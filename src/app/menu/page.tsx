"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { CATEGORIES, MENU_ITEMS, type MenuItemType } from "@/lib/utils";
import { CafeImage } from "@/components/ui/CafeImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { Clock, Flame, Search, Star } from "lucide-react";

const ALL_CATEGORIES = [{ id: "all", name: "All", description: "", image: "", itemCount: 0 }, ...CATEGORIES];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.categoryId === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navigation />
      <main className="pt-20 min-h-screen bg-cream-100">
        <section className="section-padding">
          <div className="container-wide">
            <FadeIn>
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
            </FadeIn>

            {/* Search */}
            <FadeIn delay={0.1}>
              <div className="max-w-md mx-auto mb-10">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-coffee-300" />
                  <input
                    type="text"
                    placeholder="Search our menu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-cream-300 bg-white font-body text-coffee-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent shadow-sm"
                  />
                </div>
              </div>
            </FadeIn>

            {/* Category Tabs */}
            <FadeIn delay={0.15}>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-6 py-2.5 rounded-full font-body font-medium text-sm transition-all duration-200 ${
                      activeCategory === cat.id
                        ? "bg-coffee-500 text-white shadow-md"
                        : "bg-white text-coffee-600 hover:bg-cream-200 border border-cream-300"
                    }`}
                  >
                    {cat.name}
                    {cat.id !== "all" && (
                      <span className="ml-1.5 text-xs opacity-70">
                        ({MENU_ITEMS.filter((i) => i.categoryId === cat.id).length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </FadeIn>

            {/* Menu Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredItems.map((item, index) => (
                  <MenuCard key={item.id} item={item} index={index} />
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <p className="text-coffee-400 font-body text-lg">
                  No items found. Try a different search or category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function MenuCard({ item, index }: { item: MenuItemType; index: number }) {
  return (
    <FadeIn delay={index * 0.05}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cream-200"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <CafeImage
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            placeholderColor="from-cream-200 via-coffee-100 to-amber-50"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex gap-2">
            {item.isFeatured && (
              <span className="px-3 py-1 bg-amber-400 text-coffee-800 text-xs font-body font-bold rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                Featured
              </span>
            )}
            {item.spicyLevel && item.spicyLevel > 0 && (
              <span className="px-3 py-1 bg-red-500 text-white text-xs font-body font-bold rounded-full flex items-center gap-1">
                <Flame className="w-3 h-3" />
                {item.spicyLevel === 1 ? "Mild" : item.spicyLevel === 2 ? "Medium" : "Hot"}
              </span>
            )}
          </div>
          {/* Price overlay */}
          <div className="absolute bottom-3 right-3 z-10">
            <span className="px-4 py-2 bg-coffee-700/90 backdrop-blur-sm text-white font-heading font-bold text-lg rounded-xl">
              ₹{item.price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <p className="text-xs font-body font-semibold tracking-wider uppercase text-terracotta-400 mb-1">
                {item.category}
              </p>
              <h3 className="text-lg font-heading font-bold text-coffee-700 leading-tight">
                {item.name}
              </h3>
            </div>
          </div>
          <p className="text-sm text-coffee-400 font-body leading-relaxed mb-3 line-clamp-2">
            {item.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-coffee-400 font-body">
            {item.prepTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{item.prepTime}</span>
              </div>
            )}
            {item.calories && (
              <div className="flex items-center gap-1">
                <span>{item.calories} cal</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}
