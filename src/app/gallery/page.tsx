"use client";

import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { GALLERY_IMAGES, BUSINESS_INFO } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import { Instagram } from "lucide-react";
import Link from "next/link";

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <FadeIn>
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
            </FadeIn>

            {/* Masonry Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {GALLERY_IMAGES.map((image, index) => {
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
                const heightClass = heights[index % heights.length];

                return (
                  <FadeIn
                    key={image.id}
                    delay={index * 0.05}
                    className={
                      index % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""
                    }
                  >
                    <Link
                      href={BUSINESS_INFO.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div
                        className={`group relative ${heightClass} rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300`}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />

                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/40 transition-colors duration-300 flex items-center justify-center z-10">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                            <Instagram className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-white font-body text-sm font-semibold">
                              View on Instagram
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </FadeIn>
                );
              })}
            </div>

            <FadeIn>
              <div className="text-center mt-10">
                <Link
                  href={BUSINESS_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white font-body font-semibold rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Instagram className="w-5 h-5" />
                  Follow @the.cafecompany
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
