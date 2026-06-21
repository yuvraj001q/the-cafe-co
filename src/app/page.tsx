import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { About } from "@/components/sections/About";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <FeaturedCategories />
        <About />
        <SignatureDishes />
        <InstagramGallery />
        <CustomerReviews />
        <ReservationCTA />
      </main>
      <Footer />
    </>
  );
}
