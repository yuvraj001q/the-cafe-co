"use client";

import { GALLERY_IMAGES, BUSINESS_INFO } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import { Instagram } from "lucide-react";
import Link from "next/link";

export function InstagramGallery() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
              Follow Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-coffee-700">
              @the.cafecompany
            </h2>
            <p className="mt-4 text-lg text-coffee-400 font-body max-w-2xl mx-auto">
              Peek into our world — freshly brewed moments, delicious bites,
              and the cozy corners you love.
            </p>
          </div>
        </FadeIn>

        {/* Masonry-style Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((image, index) => {
            // Create masonry effect with different heights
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
                    {/* Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cream-200 via-coffee-100 to-amber-50 group-hover:scale-110 transition-transform duration-700" />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/40 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                        <Instagram className="w-8 h-8 text-white mx-auto mb-2" />
                        <p className="text-white font-body text-sm font-semibold">
                          View on Instagram
                        </p>
                      </div>
                    </div>

                    {/* Uncomment with real images:
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    */}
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
  );
}
