"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { REVIEWS } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () =>
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  const prev = () =>
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section className="section-padding bg-coffee-700">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-300 bg-coffee-600 rounded-full border border-coffee-500">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white">
              What Our Guests Say
            </h2>
            <p className="mt-4 text-lg text-cream-300 font-body max-w-2xl mx-auto">
              Real experiences from our beloved community of coffee lovers.
            </p>
          </div>
        </FadeIn>

        {/* Reviews Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-coffee-600/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-coffee-500/50"
              >
                <Quote className="w-10 h-10 text-amber-400/30 mb-6" />

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < REVIEWS[currentIndex].rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-coffee-400"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="text-lg md:text-xl text-cream-100 font-body leading-relaxed mb-8">
                  &ldquo;{REVIEWS[currentIndex].text}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-coffee-500 flex items-center justify-center">
                    <span className="text-lg font-heading font-bold text-amber-300">
                      {REVIEWS[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-body font-semibold text-white">
                      {REVIEWS[currentIndex].name}
                    </p>
                    <p className="text-sm text-cream-300 font-body">
                      {REVIEWS[currentIndex].date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-coffee-500 flex items-center justify-center text-cream-300 hover:bg-coffee-600 hover:text-white transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {REVIEWS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-amber-400 w-6"
                      : "bg-coffee-500 hover:bg-coffee-400"
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-coffee-500 flex items-center justify-center text-cream-300 hover:bg-coffee-600 hover:text-white transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
