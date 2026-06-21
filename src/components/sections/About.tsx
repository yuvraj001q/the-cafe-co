"use client";

import { BUSINESS_INFO } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import { Clock, MapPin, Coffee } from "lucide-react";

export function About() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <FadeIn direction="left">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                {/* Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-terracotta-100 via-cream-200 to-coffee-100 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-terracotta-200/50 flex items-center justify-center">
                      <Coffee className="w-8 h-8 text-terracotta-400" />
                    </div>
                    <p className="text-coffee-400 font-body text-sm">
                      About Image
                      <br />
                      <span className="text-xs text-coffee-300">
                        /images/about-cafe.jpg
                      </span>
                    </p>
                  </div>
                </div>
                {/* Uncomment with real image:
                <Image
                  src="/images/about-cafe.jpg"
                  alt="Inside The Cafe Co. - warm and inviting atmosphere"
                  fill
                  className="object-cover"
                />
                */}
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-6 bg-coffee-500 text-white rounded-2xl shadow-xl p-6 text-center">
                <p className="text-3xl font-heading font-bold">5+</p>
                <p className="text-sm font-body text-cream-200">
                  Years of
                  <br />
                  Excellence
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Text Side */}
          <FadeIn direction="right">
            <div>
              <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-coffee-700 leading-tight mb-6">
                A Corner of
                <br />
                <span className="text-gradient">Warmth & Flavor</span>
              </h2>
              <p className="text-lg text-coffee-400 font-body leading-relaxed mb-6">
                Born from a love for great coffee and even better company, The
                Cafe Co. is where Haldwani comes to unwind. We believe every cup
                should be an experience, every bite a memory.
              </p>
              <p className="text-lg text-coffee-400 font-body leading-relaxed mb-8">
                From our carefully sourced beans to our freshly baked pastries,
                every detail is crafted with passion. Come for the coffee, stay
                for the vibes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <Coffee className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-coffee-700">
                      Premium Beans
                    </p>
                    <p className="text-sm text-coffee-400 font-body">
                      Sourced from the finest estates
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-coffee-700">
                      Open Daily
                    </p>
                    <p className="text-sm text-coffee-400 font-body">
                      {BUSINESS_INFO.hours.display}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-coffee-700">
                      Heart of Haldwani
                    </p>
                    <p className="text-sm text-coffee-400 font-body">
                      {BUSINESS_INFO.location.full}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
