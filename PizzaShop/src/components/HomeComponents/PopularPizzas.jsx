import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchPizzas } from "../../redux/slices/pizzaSlice";
import { PizzaCard } from "./PizzaCard";

export const PopularPizzas = () => {
  const dispatch = useDispatch();
  const { items: pizzas, loading, error } = useSelector((state) => state.pizzas);

  useEffect(() => {
    dispatch(fetchPizzas());
  }, [dispatch]);

  // Container Variant for Staggering Effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Individual Card Variant
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      {/* Width set to 80% */}
      <div className="w-[80%] mx-auto px-4">
        
        {/* Section Heading with Motion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-red-50 text-[#E53935] border border-red-100">
            Hot & Fresh
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-black text-slate-900">
            Our Most Popular Pizzas
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Handcrafted with love, loaded with fresh cheese and authentic toppings.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12 text-slate-500 font-semibold">
            Loading delicious pizzas from backend... 🍕
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12 text-red-500 font-semibold">
            Server error: Please make sure Node server is running on localhost:5000
          </div>
        )}

        {/* Animated Pizza Cards Grid (Limited to 8 items) */}
        {!loading && !error && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {pizzas.slice(0, 8).map((pizza) => (
              <motion.div
                key={pizza._id || pizza.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <PizzaCard pizza={pizza} />
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
};