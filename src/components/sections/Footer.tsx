"use client";

import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Clock,
  ArrowUp,
} from "lucide-react";

const FOOTER_LINKS = {
  menu: [
    { label: "Coffee", href: "/menu?category=coffee" },
    { label: "Pizza", href: "/menu?category=pizza" },
    { label: "Burgers", href: "/menu?category=burgers" },
    { label: "Desserts", href: "/menu?category=desserts" },
    { label: "Full Menu", href: "/menu" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reservations", href: "/reservation" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-coffee-800 text-cream-200">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <FadeIn>
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="relative h-12 w-12 rounded-full overflow-hidden">
                  <Image
                    src="/images/logo.jpg"
                    alt="The Cafe Co. Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-lg leading-tight">
                    {BUSINESS_INFO.shortName}
                  </p>
                  <p className="text-[10px] font-body text-cream-300 tracking-wider uppercase">
                    Bakes & Beans
                  </p>
                </div>
              </Link>
              <p className="text-sm text-cream-300 font-body leading-relaxed mb-6">
                {BUSINESS_INFO.description}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={BUSINESS_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-coffee-700 flex items-center justify-center hover:bg-coffee-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-coffee-700 flex items-center justify-center hover:bg-coffee-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-coffee-700 flex items-center justify-center hover:bg-coffee-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Menu Links */}
          <FadeIn delay={0.1}>
            <div>
              <h3 className="font-heading font-bold text-white text-lg mb-4">
                Our Menu
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.menu.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-300 hover:text-white font-body transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Company Links */}
          <FadeIn delay={0.2}>
            <div>
              <h3 className="font-heading font-bold text-white text-lg mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-300 hover:text-white font-body transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn delay={0.3}>
            <div>
              <h3 className="font-heading font-bold text-white text-lg mb-4">
                Visit Us
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-cream-300 font-body">
                    {BUSINESS_INFO.location.full}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`}
                    className="text-sm text-cream-300 font-body hover:text-white transition-colors"
                  >
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="text-sm text-cream-300 font-body hover:text-white transition-colors"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-sm text-cream-300 font-body">
                    {BUSINESS_INFO.hours.display} Daily
                  </span>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-coffee-700">
        <div className="container-wide px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream-400 font-body">
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-coffee-700 flex items-center justify-center hover:bg-coffee-600 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
