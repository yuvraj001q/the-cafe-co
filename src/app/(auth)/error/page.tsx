"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Coffee, AlertTriangle } from "lucide-react";

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessages: Record<string, string> = {
    Configuration:
      "Server configuration error. Please check that environment variables (NEXTAUTH_SECRET, DATABASE_URL) are properly set.",
    AccessDenied: "Access denied. Only admin users can sign in.",
    CredentialsSignin: "Invalid email or password.",
    Default: "An error occurred during sign in.",
  };

  const message = errorMessages[error || ""] || errorMessages.Default;

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="w-12 h-12 rounded-full bg-coffee-500 flex items-center justify-center">
            <Coffee className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-coffee-700 text-xl leading-tight">
              The Cafe Co.
            </p>
            <p className="text-xs font-body text-coffee-400 tracking-wider uppercase">
              Admin Portal
            </p>
          </div>
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-cream-200">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold text-coffee-700 mb-2">
            Sign In Error
          </h1>
          <p className="text-coffee-400 font-body mb-6">{message}</p>
          {error && (
            <p className="text-xs text-coffee-300 font-body mb-6">
              Error code: {error}
            </p>
          )}
          <Link href="/login" className="btn-primary inline-block">
            Try Again
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream-100 flex items-center justify-center">
          <p className="text-coffee-400 font-body">Loading...</p>
        </div>
      }
    >
      <ErrorContent />
    </Suspense>
  );
}
