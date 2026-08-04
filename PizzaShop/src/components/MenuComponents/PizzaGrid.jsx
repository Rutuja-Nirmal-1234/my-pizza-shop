import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, AlertCircle } from "lucide-react";
import { fetchPizzas } from "../../redux/slices/pizzaSlice";
import { PizzaCard } from "../HomeComponents/PizzaCard"; // 👈 PizzaCard ko import kiya

export const PizzaGrid = ({ category, searchQuery, isVegOnly, priceFilter }) => {
  const dispatch = useDispatch();
  const { items: pizzas, loading, error } = useSelector((state) => state.pizzas);

  // Fetch Pizzas via Redux
  useEffect(() => {
    dispatch(fetchPizzas());
  }, [dispatch]);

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
          {error || "Unable to connect to the backend database."}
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
        {sortedPizzas.map((pizza) => (
          <motion.div
            key={pizza._id || pizza.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {/* 👈 Ab yahan seedha PizzaCard component use ho raha hai */}
            <PizzaCard pizza={pizza} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};