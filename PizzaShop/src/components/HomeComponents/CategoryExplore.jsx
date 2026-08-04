import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const categoriesData = [
  {
    id: "Veg",
    name: "Veg Pizzas",
    subtitle: "100% Pure Veg Delights",
    description:
      "Handcrafted crust loaded with crisp capsicum, golden corn, fresh paneer, and rich mozzarella cheese.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=80",
    itemCount: "10+ Items Available",
    badge: "Most Popular",
  },
  {
    id: "Non-Veg",
    name: "Non-Veg Pizzas",
    subtitle: "Juicy & Smoked Meats",
    description:
      "Packed with spicy pepperoni, BBQ smoked chicken, juicy sausages, and authentic Italian herbs.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=80",
    itemCount: "10+ Items Available",
    badge: "Meat Lover's Choice",
  },
  {
    id: "CheeseBurst",
    name: "Cheese Burst",
    subtitle: "Molten Liquid Cheese Crust",
    description:
      "Our signature crust oozing with molten liquid cheddar cheese for the ultimate indulgence.",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1000&q=80",
    itemCount: "Chef Special",
    badge: "Extra Cheese",
  },
  {
    id: "Sides",
    name: "Sides & Garlic Bread",
    subtitle: "Crispy Sides & Desserts",
    description:
      "Pair your pizza with freshly baked stuffed garlic breadsticks, dips, and chilled beverages.",
    image:
      "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=1000&q=80",
    itemCount: "Snacks & Drinks",
    badge: "Crispy & Fresh",
  },
];

export const CategoryExplore = () => {
  const [activeCategory, setActiveCategory] = useState(categoriesData[0]);
  const [isUserInteracted, setIsUserInteracted] = useState(false);

  // Auto-switch category every 2.5 seconds
  useEffect(() => {
    if (isUserInteracted) return;

    const interval = setInterval(() => {
      setActiveCategory((prevCat) => {
        const currentIndex = categoriesData.findIndex(
          (c) => c.id === prevCat.id
        );
        const nextIndex = (currentIndex + 1) % categoriesData.length;
        return categoriesData[nextIndex];
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isUserInteracted]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setIsUserInteracted(true);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF5F5] via-white to-[#FFF8F6] py-16 lg:py-24">
      {/* Hero-matching Background Blur Orbs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-orange-200/50 opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red-200/40 opacity-30 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-red-50 text-[#E53935] border border-red-100 shadow-sm">
            <Sparkles size={14} /> Menu Categories
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-gray-900 tracking-tight">
            Explore What You Crave
          </h2>
          <p className="mt-2 text-base text-gray-600 font-medium">
            Handcrafted categories baked fresh to perfection for every slice lover.
          </p>
        </motion.div>

        {/* Grid Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-red-100/60 shadow-xl shadow-red-900/5">
          
          {/* LEFT SIDE: Slides in from the LEFT (x: -80 -> 0) */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-3"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E53935] mb-2">
              Select Category
            </p>

            {categoriesData.map((cat) => {
              const isActive = activeCategory.id === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between relative ${
                    isActive
                      ? "bg-red-50 border-2 border-[#E53935] shadow-md shadow-red-100"
                      : "bg-white hover:bg-gray-50 border-2 border-slate-100 text-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3.5 h-3.5 rounded-full transition-all ${
                        isActive ? "bg-[#E53935] scale-125 shadow-sm shadow-red-300" : "bg-gray-300"
                      }`}
                    />
                    <div>
                      <h3
                        className={`text-base font-extrabold ${
                          isActive ? "text-[#E53935]" : "text-gray-900"
                        }`}
                      >
                        {cat.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <span className="text-[10px] font-extrabold bg-[#E53935] text-white px-3 py-1 rounded-full shadow-sm">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* RIGHT SIDE: Slides in from the RIGHT (x: 80 -> 0) */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative min-h-[340px] flex flex-col justify-between rounded-2xl overflow-hidden bg-gray-950 text-white p-6 md:p-8 border border-gray-800 shadow-2xl"
          >
            {/* Smooth Banner Image Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 z-0"
              >
                <img
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Top Badges */}
            <div className="relative z-10 flex justify-between items-center">
              <span className="bg-white/20 backdrop-blur-md text-white border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {activeCategory.badge}
              </span>
              <span className="text-xs font-bold text-amber-300 bg-black/50 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                {activeCategory.itemCount}
              </span>
            </div>

            {/* Bottom Content Dynamic Motion */}
            <div className="relative z-10 mt-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id + "-text"}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl md:text-4xl font-black text-white tracking-wide">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-gray-200 leading-relaxed max-w-md font-medium">
                    {activeCategory.description}
                  </p>

                  <div className="mt-6">
                    <a
                      href={`/pizzas?category=${activeCategory.id}`}
                      className="inline-flex items-center gap-2 bg-[#E53935] hover:bg-[#c62828] text-white px-6 py-3 rounded-full font-bold text-xs md:text-sm shadow-lg shadow-red-900/40 transition-all active:scale-95"
                    >
                      <span>Explore {activeCategory.name}</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};