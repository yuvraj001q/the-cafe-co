"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Calendar,
  ShoppingBag,
  UtensilsCrossed,
  LogOut,
  Menu,
  X,
  Image as ImageIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const ADMIN_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/reservations", label: "Reservations", icon: Calendar },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/dashboard/gallery", label: "Gallery", icon: ImageIcon },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-coffee-700 text-white rounded-lg flex items-center justify-center"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-coffee-800 text-white z-40 transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0">
              <Image src="/images/logo.jpg" alt="The Cafe Co." width={36} height={36} className="object-contain" />
            </div>
            <div>
              <p className="font-heading font-bold text-sm leading-tight">
                The Cafe Co.
              </p>
              <p className="text-[10px] text-cream-300 tracking-wider uppercase">
                Admin Panel
              </p>
            </div>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {ADMIN_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm transition-all",
                  isActive
                    ? "bg-coffee-600 text-white"
                    : "text-cream-300 hover:bg-coffee-700 hover:text-white"
                )}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm text-cream-300 hover:bg-coffee-700 hover:text-white transition-all mb-1"
          >
            <Image src="/images/logo.jpg" alt="The Cafe Co." width={20} height={20} className="object-contain" />
            View Website
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-body text-sm text-cream-300 hover:bg-red-600 hover:text-white transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
