"use client";

import { motion } from "framer-motion";
import { SIGNATURE_DISHES } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import { Star } from "lucide-react";

export function SignatureDishes() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
              Signature Dishes
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-coffee-700">
              Taste the Difference
            </h2>
            <p className="mt-4 text-lg text-coffee-400 font-body max-w-2xl mx-auto">
              Our chef&apos;s most beloved creations — dishes that keep our guests
              coming back for more.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SIGNATURE_DISHES.map((dish, index) => (
            <FadeIn key={dish.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group bg-cream-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cream-200"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-cream-200 to-coffee-100 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                      <p className="text-coffee-300 font-body text-xs text-center px-4">
                        {dish.image}
                      </p>
                    </div>
                    {/* Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-coffee-500 text-white text-xs font-body font-semibold rounded-full">
                        {dish.badge}
                      </span>
                    </div>
                    {/* Uncomment with real images:
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    */}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs font-body font-semibold tracking-wider uppercase text-terracotta-400 mb-1">
                          {dish.category}
                        </p>
                        <h3 className="text-xl font-heading font-bold text-coffee-700">
                          {dish.name}
                        </h3>
                      </div>
                      <span className="text-xl font-heading font-bold text-amber-500">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-coffee-400 font-body text-sm leading-relaxed mb-4">
                      {dish.description}
                    </p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
