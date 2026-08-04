import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingBag, Loader2, AlertCircle } from "lucide-react";
import { fetchPizzas } from "../../redux/slices/pizzaSlice";

export const PizzaGrid = ({ category, searchQuery, isVegOnly, priceFilter }) => {
  const dispatch = useDispatch();
  const { items: pizzas, loading, error } = useSelector((state) => state.pizzas);

  // Selected size state for each pizza: { pizzaId: 'S' | 'M' | 'L' }
  const [selectedSizes, setSelectedSizes] = useState({});

  // Fetch Pizzas via Redux
  useEffect(() => {
    dispatch(fetchPizzas());
  }, [dispatch]);

  // Handle Size Change
  const handleSizeChange = (pizzaId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [pizzaId]: size }));
  };

  // Client-side Filtering
  const filteredPizzas = pizzas.filter((pizza) => {
    if (category !== "All") {
      if (category === "Veg" && !pizza.isVeg) return false;
      if (category === "Non-Veg" && pizza.isVeg) return false;
      if (category === "CheeseBurst" && pizza.category !== "CheeseBurst") {
        if (!pizza.name.toLowerCase().includes("cheese")) return false;
      }
      if (category === "Sides" && pizza.category !== "Sides") return false;
    }

    if (isVegOnly && !pizza.isVeg) return false;

    if (
      searchQuery &&
      !pizza.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !pizza.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  // Sorting
  const sortedPizzas = [...filteredPizzas].sort((a, b) => {
    const getPrice = (item) => (typeof item.price === "object" ? item.price?.M : item.price) || 0;
    if (priceFilter === "lowToHigh") return getPrice(a) - getPrice(b);
    if (priceFilter === "highToLow") return getPrice(b) - getPrice(a);
    return 0;
  });

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200">
        <Loader2 className="w-10 h-10 text-[#E53935] animate-spin mb-3" />
        <p className="text-sm font-bold text-slate-700">Loading Hot & Fresh Menu...</p>
      </div>
    );
  }

  // --- ERROR STATE ---
  if (error) {
    return (
      <div className="py-16 p-6 flex flex-col items-center justify-center bg-red-50/50 rounded-2xl border border-red-200 text-center">
        <AlertCircle className="w-12 h-12 text-[#E53935] mb-3" />
        <h3 className="text-base font-bold text-slate-800">Server Connection Error</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm">
          {error || "Unable to connect to the backend database. Make sure your Express backend server is running on port 5000."}
        </p>
      </div>
    );
  }

  // --- EMPTY STATE ---
  if (sortedPizzas.length === 0) {
    return (
      <div className="py-20 p-6 text-center bg-white rounded-2xl border border-slate-200">
        <span className="text-4xl block mb-3">🔍🍕</span>
        <h3 className="text-lg font-bold text-slate-800">No Pizzas Found</h3>
        <p className="text-xs text-slate-500 mt-1">
          Try adjusting your search or switching categories to find what you crave.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {sortedPizzas.map((pizza) => {
          const pizzaId = pizza._id || pizza.id;
          const currentSize = selectedSizes[pizzaId] || "M";
          const currentPrice =
            typeof pizza.price === "object"
              ? pizza.price[currentSize]
              : pizza.price;

          return (
            <motion.div
              key={pizzaId}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image & Top Badges */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Veg / Non-Veg Indicator Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md shadow-sm border border-slate-100 flex items-center gap-1.5">
                  <div
                    className={`w-3.5 h-3.5 border-2 ${
                      pizza.isVeg ? "border-green-600" : "border-red-600"
                    } p-0.5 flex items-center justify-center rounded-sm`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        pizza.isVeg ? "bg-green-600" : "bg-red-600"
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-800">
                    {pizza.isVeg ? "VEG" : "NON-VEG"}
                  </span>
                </div>

                {/* Rating Badge */}
                {pizza.rating && (
                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span>{pizza.rating}</span>
                  </div>
                )}
              </div>

              {/* Pizza Details */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#E53935] transition-colors">
                    {pizza.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {pizza.description}
                  </p>
                </div>

                {/* Size Selector (S, M, L) - Only show if price is an object */}
                {typeof pizza.price === "object" && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Size:
                    </span>
                    <div className="flex bg-slate-100 p-0.5 rounded-lg">
                      {["S", "M", "L"].map((size) => (
                        <button
                          key={size}
                          onClick={() => handleSizeChange(pizzaId, size)}
                          className={`px-2.5 py-1 text-[10px] font-extrabold rounded-md transition-all ${
                            currentSize === size
                              ? "bg-[#E53935] text-white shadow-sm"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price & Add To Cart Button */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      Price
                    </span>
                    <span className="text-lg font-black text-slate-900">
                      ₹{currentPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Added ${pizza.name} ${typeof pizza.price === "object" ? `(${currentSize})` : ""} to Cart!`);
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#E53935] hover:bg-[#c62828] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-red-200 transition-all active:scale-95"
                  >
                    <ShoppingBag size={14} />
                    <span>ADD</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};