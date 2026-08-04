import { X, Tag, Search, Leaf } from "lucide-react";

export const ActiveFilterPills = ({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  isVegOnly,
  setIsVegOnly,
}) => {
  // Check if any filter is active
  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery !== "" || isVegOnly;

  if (!hasActiveFilters) {
    return (
      <span className="text-xs text-slate-400 font-medium">
        All items showing
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mt-1.5">
      {/* Category Pill */}
      {selectedCategory !== "All" && (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-[#E53935] border border-red-200">
          <Tag size={12} />
          <span>Category: {selectedCategory}</span>
          <button
            onClick={() => setSelectedCategory("All")}
            className="hover:bg-red-200 rounded-full p-0.5 transition-colors"
          >
            <X size={12} />
          </button>
        </span>
      )}

      {/* Veg Only Pill */}
      {isVegOnly && (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-green-50 text-green-700 border border-green-200">
          <Leaf size={12} />
          <span>Pure Veg</span>
          <button
            onClick={() => setIsVegOnly(false)}
            className="hover:bg-green-200 rounded-full p-0.5 transition-colors"
          >
            <X size={12} />
          </button>
        </span>
      )}

      {/* Search Query Pill */}
      {searchQuery && (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
          <Search size={12} />
          <span>"{searchQuery}"</span>
          <button
            onClick={() => setSearchQuery("")}
            className="hover:bg-slate-200 rounded-full p-0.5 transition-colors"
          >
            <X size={12} />
          </button>
        </span>
      )}
    </div>
  );
};