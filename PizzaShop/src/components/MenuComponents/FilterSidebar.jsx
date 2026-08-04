import { Search, Flame, Leaf, Drumstick, Pizza as PizzaIcon, CupSoda } from "lucide-react";

export const FilterSidebar = ({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  isVegOnly,
  setIsVegOnly,
}) => {
  const categories = [
    { id: "All", label: "All Menu", icon: PizzaIcon, color: "text-slate-600" },
    { id: "Veg", label: "Veg Delights", icon: Leaf, color: "text-green-600" },
    { id: "Non-Veg", label: "Non-Veg Feast", icon: Drumstick, color: "text-red-600" },
    { id: "CheeseBurst", label: "Cheese Burst", icon: Flame, color: "text-amber-500" },
    { id: "Sides", label: "Sides & Drinks", icon: CupSoda, color: "text-blue-500" },
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. SEARCH BAR */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
          Search Pizza
        </label>
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Margherita, Paneer..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#E53935] focus:bg-white transition-all"
          />
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 2. PURE VEG ONLY TOGGLE */}
      <div className="p-3.5 bg-green-50/60 border border-green-200/60 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Veg Dot Symbol */}
          <div className="w-4 h-4 border-2 border-green-600 p-0.5 flex items-center justify-center rounded-sm">
            <div className="w-2 h-2 bg-green-600 rounded-full" />
          </div>
          <span className="text-xs font-bold text-slate-800">Pure Veg Only</span>
        </div>

        {/* Toggle Switch */}
        <button
          type="button"
          onClick={() => setIsVegOnly(!isVegOnly)}
          className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
            isVegOnly ? "bg-green-600 justify-end" : "bg-slate-300 justify-start"
          }`}
        >
          <div className="w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform" />
        </button>
      </div>

      {/* 3. CATEGORIES LIST */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
          Categories
        </label>
        <div className="space-y-1.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-[#E53935] text-white shadow-md shadow-red-200"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    size={16}
                    className={isActive ? "text-white" : cat.color}
                  />
                  <span>{cat.label}</span>
                </div>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};