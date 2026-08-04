import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// --- COMMON COMPONENTS ---
import { Navbar } from "../components/common/Navbar";
import { Footer } from "../components/common/Footer";

// --- MENU SPECIFIC COMPONENTS (Uncomment as we build them) ---
// import { MenuHero } from "../components/MenuComponents/MenuHero";
import { FilterSidebar } from "../components/MenuComponents/FilterSidebar";
import { PizzaGrid } from "../components/MenuComponents/PizzaGrid";
import { SortDropdown } from "../components/MenuComponents/SortDropdown";
import { ActiveFilterPills } from "../components/MenuComponents/ActiveFilterPills";

export const Menu = () => {
  // --- FILTER STATES ---
  const [selectedCategory, setSelectedCategory] = useState("All"); // All, Veg, Non-Veg, CheeseBurst, Sides
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState("all"); // all, lowToHigh, highToLow
  const [isVegOnly, setIsVegOnly] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* 1. Top Navigation */}
      <Navbar />

      {/* 2. Menu Hero Banner Section */}
      {/* <MenuHero /> */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-6 text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block bg-[#E53935] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Oven Fresh Menu 🍕
          </span>
          <h1 className="text-3xl md:text-5xl font-black">
            Our Delicious Pizzas & Sides
          </h1>
          <p className="mt-2 text-sm text-slate-300 max-w-xl mx-auto">
            Filter by your craving, choice of crust, or dietary preference. Made
            with 100% real mozzarella.
          </p>
        </div>
      </section>

      {/* 3. Main Menu Content Area (Sidebar + Pizza Grid) */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ========================================== */}
          {/* LEFT SIDEBAR: Category Filters (3 Columns) */}
          {/* ========================================== */}
          <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setIsVegOnly(false);
                }}
                className="text-xs font-semibold text-[#E53935] hover:underline"
              >
                Reset All
              </button>
            </div>

            <FilterSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isVegOnly={isVegOnly}
              setIsVegOnly={setIsVegOnly}
            />
          </aside>

          {/* ========================================== */}
          {/* RIGHT CONTENT: Pizza Cards Grid (9 Columns)*/}
          {/* ========================================== */}
          <section className="lg:col-span-9 space-y-6">
            {/* Top Bar: Active Filters & Sorting */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              {/* Active Filter Status */}
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Showing results for:{" "}
                  <span className="text-[#E53935] font-bold">
                    {selectedCategory}
                  </span>
                </p>
                <ActiveFilterPills
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  isVegOnly={isVegOnly}
                  setIsVegOnly={setIsVegOnly}
                />
              </div>

              {/* Sorting Dropdown */}
              <SortDropdown
                priceFilter={priceFilter}
                setPriceFilter={setPriceFilter}
              />
              
            </div>

            {/* Pizza Cards Display Grid */}
            <PizzaGrid
              category={selectedCategory}
              searchQuery={searchQuery}
              isVegOnly={isVegOnly}
              priceFilter={priceFilter}
            />

            {/* Temporary Placeholder for Pizza Grid */}
           
          </section>
        </div>
      </main>

      {/* 4. Bottom Footer */}
      <Footer />
    </div>
  );
};
