import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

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

              {/* Reservation Form */}
              <form className="bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-cream-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Party Size
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Person" : "People"}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                      Time
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent">
                      {[
                        "10:00 AM",
                        "11:00 AM",
                        "12:00 PM",
                        "1:00 PM",
                        "2:00 PM",
                        "3:00 PM",
                        "4:00 PM",
                        "5:00 PM",
                        "6:00 PM",
                        "7:00 PM",
                        "8:00 PM",
                        "9:00 PM",
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                    Special Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any dietary requirements, celebrations, or special requests..."
                    className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
