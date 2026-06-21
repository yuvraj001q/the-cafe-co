"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";

export function ReservationCTA() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta-400 via-amber-400 to-coffee-500" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container-wide relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Calendar className="w-4 h-4 text-white" />
              <span className="text-sm font-body font-semibold text-white">
                Reserve Your Spot
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
              Ready for an
              <br />
              Unforgettable Experience?
            </h2>

            <p className="text-lg text-white/80 font-body max-w-xl mx-auto mb-8 leading-relaxed">
              Book your table at The Cafe Co. and enjoy our signature dishes in
              a warm, cozy atmosphere. Perfect for dates, family outings, or
              catch-ups with friends.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-coffee-700 font-body font-semibold rounded-lg hover:bg-cream-100 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Book a Table
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent border-2 border-white text-white font-body font-semibold rounded-lg hover:bg-white hover:text-coffee-700 transition-all duration-200"
              >
                Call Us Now
              </a>
            </div>

            <p className="mt-6 text-sm text-white/60 font-body">
              {BUSINESS_INFO.hours.note} • {BUSINESS_INFO.hours.display}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
