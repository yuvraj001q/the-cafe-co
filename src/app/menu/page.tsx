import type { Metadata } from "next";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our full menu — artisanal coffee, wood-fired pizza, gourmet burgers, and handcrafted desserts at The Cafe Co. in Haldwani.",
};

export default function MenuPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 mb-4 text-sm font-body font-semibold tracking-wider uppercase text-amber-500 bg-amber-50 rounded-full border border-amber-100">
                Our Menu
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-coffee-700">
                Taste the Difference
              </h1>
              <p className="mt-4 text-lg text-coffee-400 font-body max-w-2xl mx-auto">
                From artisanal coffees to wood-fired pizzas, explore our curated
                menu crafted with love.
              </p>
            </div>

            {/* Category Tabs - placeholder */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {["All", "Coffee", "Pizza", "Burgers", "Desserts"].map(
                (cat) => (
                  <button
                    key={cat}
                    className="px-6 py-2.5 rounded-full font-body font-medium text-sm transition-all duration-200 bg-coffee-500 text-white shadow-md"
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            {/* Menu Grid - placeholder */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-2xl overflow-hidden shadow-md border border-cream-200"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-cream-200 to-coffee-100 flex items-center justify-center">
                    <p className="text-coffee-300 font-body text-sm">
                      Menu Item Image
                    </p>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-heading font-bold text-coffee-700">
                        Menu Item
                      </h3>
                      <span className="text-lg font-heading font-bold text-amber-500">
                        ₹0
                      </span>
                    </div>
                    <p className="text-sm text-coffee-400 font-body">
                      Item description will go here.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
