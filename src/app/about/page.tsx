import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The Cafe Co. — a premium cafe and bakery in Haldwani, Uttarakhand, serving artisanal coffee and freshly baked goods since day one.",
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-terracotta-100 via-cream-200 to-coffee-100 flex items-center justify-center">
                <p className="text-coffee-300 font-body text-sm text-center px-4">
                  About Image
                  <br />
                  /images/about-cafe.jpg
                </p>
              </div>

              {/* Content */}
              <div>
                <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                  Our Story
                </span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold text-coffee-700 leading-tight mb-6">
                  A Corner of
                  <br />
                  <span className="text-gradient">Warmth & Flavor</span>
                </h1>
                <p className="text-lg text-coffee-400 font-body leading-relaxed mb-6">
                  Born from a love for great coffee and even better company, The
                  Cafe Co. is where Haldwani comes to unwind. We believe every
                  cup should be an experience, every bite a memory.
                </p>
                <p className="text-lg text-coffee-400 font-body leading-relaxed mb-6">
                  From our carefully sourced beans to our freshly baked pastries,
                  every detail is crafted with passion. Come for the coffee, stay
                  for the vibes.
                </p>
                <p className="text-lg text-coffee-400 font-body leading-relaxed">
                  Located in the heart of Haldwani, Uttarakhand, we serve
                  artisanal coffee, wood-fired pizza, gourmet burgers, and
                  handcrafted desserts daily from 10 AM to 10 PM.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
