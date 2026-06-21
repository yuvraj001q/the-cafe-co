import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";
import { BUSINESS_INFO } from "@/lib/utils";
import { PageTransition } from "@/components/ui/PageTransition";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thecafeco.in"),
  title: {
    default: `${BUSINESS_INFO.name} | Premium Cafe & Bakery in Haldwani`,
    template: `%s | ${BUSINESS_INFO.shortName}`,
  },
  description: BUSINESS_INFO.description,
  keywords: [
    "cafe in haldwani",
    "bakery in haldwani",
    "coffee shop haldwani",
    "best cafe uttarakhand",
    "pizza haldwani",
    "burgers haldwani",
    "desserts haldwani",
    "cafe near me",
    "bakes and beans",
    "the cafe co",
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  creator: BUSINESS_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://thecafeco.in",
    siteName: BUSINESS_INFO.name,
    title: `${BUSINESS_INFO.name} | Premium Cafe & Bakery`,
    description: BUSINESS_INFO.description,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${BUSINESS_INFO.name} - Interior`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BUSINESS_INFO.name,
    description: BUSINESS_INFO.description,
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://thecafeco.in",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.description,
    url: "https://thecafeco.in",
    telephone: BUSINESS_INFO.contact.phone,
    email: BUSINESS_INFO.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS_INFO.location.city,
      addressRegion: BUSINESS_INFO.location.state,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
    sameAs: [BUSINESS_INFO.social.instagram, BUSINESS_INFO.social.facebook],
    priceRange: "$$",
    servesCuisine: ["Coffee", "Italian", "American", "Bakery"],
    geo: {
      "@type": "GeoCoordinates",
      latitude: "29.2167",
      longitude: "79.5167",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/images/logo.jpg" type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <Providers>
          <PageTransition>{children}</PageTransition>
        </Providers>
      </body>
    </html>
  );
}
