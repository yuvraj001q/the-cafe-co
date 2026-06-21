import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Cafe Co. in Haldwani, Uttarakhand. Reach us by phone, email, or visit us daily from 10 AM to 10 PM.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                  Get in Touch
                </span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold text-coffee-700">
                  Contact Us
                </h1>
                <p className="mt-4 text-lg text-coffee-400 font-body">
                  We&apos;d love to hear from you. Drop us a message!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                {/* Contact Info */}
                <div>
                  <h2 className="text-2xl font-heading font-bold text-coffee-700 mb-6">
                    Visit Us
                  </h2>
                  <div className="space-y-5">
                    <div>
                      <p className="font-body font-semibold text-coffee-700">
                        Address
                      </p>
                      <p className="text-coffee-400 font-body">
                        Haldwani, Uttarakhand, India
                      </p>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-coffee-700">
                        Phone
                      </p>
                      <p className="text-coffee-400 font-body">
                        +91 XXXXX XXXXX
                      </p>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-coffee-700">
                        Email
                      </p>
                      <p className="text-coffee-400 font-body">
                        hello@thecafeco.in
                      </p>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-coffee-700">
                        Hours
                      </p>
                      <p className="text-coffee-400 font-body">
                        10:00 AM – 10:00 PM Daily
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <form className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-cream-200">
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-semibold text-coffee-700 mb-2">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Your message..."
                        className="w-full px-4 py-3 rounded-lg border border-cream-300 font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
