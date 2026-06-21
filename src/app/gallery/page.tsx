import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore The Cafe Co. — cozy interiors, artisanal coffee, freshly baked goods, and Instagram-worthy moments in Haldwani.",
};

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                Gallery
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-coffee-700">
                @the.cafecompany
              </h1>
              <p className="mt-4 text-lg text-coffee-400 font-body max-w-2xl mx-auto">
                Peek into our world — freshly brewed moments, delicious bites,
                and the cozy corners you love.
              </p>
            </div>

            {/* Masonry Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {Array.from({ length: 12 }).map((_, i) => {
                const heights = [
                  "aspect-square",
                  "aspect-[3/4]",
                  "aspect-square",
                  "aspect-[4/3]",
                  "aspect-[4/3]",
                  "aspect-square",
                  "aspect-[3/4]",
                  "aspect-square",
                  "aspect-square",
                  "aspect-[4/3]",
                  "aspect-square",
                  "aspect-[3/4]",
                ];
                return (
                  <div
                    key={i}
                    className={`${heights[i]} ${i % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""} rounded-xl bg-gradient-to-br from-cream-200 via-coffee-100 to-amber-50 flex items-center justify-center`}
                  >
                    <p className="text-coffee-300 font-body text-xs text-center px-2">
                      /images/gallery-{i + 1}.jpg
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
