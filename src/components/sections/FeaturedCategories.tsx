"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";

export function FeaturedCategories() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
              Our Menu
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-coffee-700">
              What Are You Craving?
            </h2>
            <p className="mt-4 text-lg text-coffee-400 font-body max-w-2xl mx-auto">
              From artisanal coffees to wood-fired pizzas, explore our curated
              categories crafted with love.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <FadeIn key={category.id} delay={index * 0.1}>
              <Link href={`/menu?category=${category.id}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
                >
                  {/* Placeholder gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-coffee-100 via-cream-200 to-amber-50 group-hover:scale-110 transition-transform duration-700" />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="text-xs font-body font-semibold tracking-wider uppercase text-amber-300 mb-2">
                      {category.itemCount}+ Items
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-white mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-cream-200 font-body mb-3">
                      {category.description}
                    </p>
                    <div className="flex items-center text-sm font-body font-semibold text-amber-300 group-hover:text-amber-200 transition-colors">
                      <span>Explore Menu</span>
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Uncomment when real images are added:
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  */}
                </motion.div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
