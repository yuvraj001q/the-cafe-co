"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream-100">
      <div className="container-wide section-padding w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100"
            >
              Haldwani&apos;s Favorite Cafe
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-coffee-700 leading-[1.1] mb-6"
            >
              Where Every
              <br />
              <span className="text-gradient">Sip Tells</span>
              <br />
              a Story
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg md:text-xl text-coffee-400 font-body max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {BUSINESS_INFO.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/menu" className="btn-primary group">
                Explore Our Menu
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/reservation" className="btn-secondary group">
                <Calendar className="mr-2 w-4 h-4" />
                Book a Table
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-coffee-400 font-body"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-olive-400 rounded-full animate-pulse" />
                <span>Open Daily {BUSINESS_INFO.hours.display}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              {/* Placeholder - Replace with real image */}
              <div className="absolute inset-0 bg-gradient-to-br from-coffee-100 via-cream-200 to-terracotta-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-coffee-200/50 flex items-center justify-center">
                    <span className="text-3xl">☕</span>
                  </div>
                  <p className="text-coffee-400 font-body text-sm">
                    Hero Image
                    <br />
                    <span className="text-xs text-coffee-300">
                      /images/hero-cafe.jpg
                    </span>
                  </p>
                </div>
              </div>
              {/* Uncomment when real image is added:
              <Image
                src="/images/hero-cafe.jpg"
                alt="The Cafe Co. - Cozy cafe interior with warm lighting"
                fill
                className="object-cover"
                priority
              />
              */}
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 sm:bottom-8 sm:-left-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <div>
                <p className="font-body font-bold text-coffee-700">4.8 Rating</p>
                <p className="text-sm text-coffee-400 font-body">200+ Reviews</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
