import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import ReservationForm from "@/components/sections/ReservationForm";

export const metadata: Metadata = {
  title: "Reservation",
  description:
    "Book a table at The Cafe Co. in Haldwani. Reserve your spot for a cozy dining experience with artisanal coffee and freshly baked goods.",
};

export default function ReservationPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                  Book a Table
                </span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold text-coffee-700">
                  Reserve Your Spot
                </h1>
                <p className="mt-4 text-lg text-coffee-400 font-body">
                  Open Daily 10:00 AM – 10:00 PM
                </p>
              </div>
              <ReservationForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
