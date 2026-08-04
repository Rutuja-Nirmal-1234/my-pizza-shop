import { ArrowUpDown } from "lucide-react";

export const SortDropdown = ({ priceFilter, setPriceFilter }) => {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs font-bold text-slate-500 whitespace-nowrap flex items-center gap-1">
        <ArrowUpDown size={14} className="text-[#E53935]" />
        <span>Sort By:</span>
      </label>

      <select
        value={priceFilter}
        onChange={(e) => setPriceFilter(e.target.value)}
        className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:border-[#E53935] cursor-pointer transition-all hover:bg-slate-100"
      >
        <option value="all">Recommended 🌟</option>
        <option value="lowToHigh">Price: Low to High 📈</option>
        <option value="highToLow">Price: High to Low 📉</option>
      </select>
    </div>
  );
};