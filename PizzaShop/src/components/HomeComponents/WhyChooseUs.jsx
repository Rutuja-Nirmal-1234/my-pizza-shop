import { motion } from "framer-motion";
import {
  Truck,
  Leaf,
  ChefHat,
  Pizza,
  Star,
} from "lucide-react";

import whyChooseImage from "../../assets/images/whychoose.webp";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Hot, oven-fresh pizzas delivered directly to your doorstep in 30 mins.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "100% real mozzarella cheese and daily farm-picked fresh vegetables.",
  },
  {
    icon: ChefHat,
    title: "Expert Chefs",
    description: "Handcrafted with traditional techniques and passion by master chefs.",
  },
  {
    icon: Pizza,
    title: "Custom Pizza",
    description: "Tailor your crust, sauce, and toppings exactly the way you love it.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="bg-gradient-to-b from-slate-50/50 to-white py-16 md:py-24 overflow-hidden">
      {/* 70% Width Wrapper */}
      <div className="max-w-5xl mx-auto px-6">

        {/* Main Grid: Left Side Text & Image | Right Side Cards */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* LEFT SIDE: Heading, Text & Image Visual */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-left"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-red-50 text-[#E53935] border border-red-100">
                Why Choose Us
              </span>

              <h2 className="mt-4 text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                More Than Pizza, <br />
                <span className="bg-gradient-to-r from-[#E53935] to-orange-500 bg-clip-text text-transparent">
                  It's An Experience.
                </span>
              </h2>

              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Fresh ingredients, authentic handcrafted recipes, and passion in every slice—delivered hot to your table.
              </p>
            </motion.div>

            {/* Left Showcase Image with Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative mt-8 flex justify-center lg:justify-start"
            >
              <div className="relative w-full max-w-[260px]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tr from-orange-200 to-red-200 rounded-full blur-2xl opacity-60 -z-10" />

                <img
                  src={whyChooseImage}
                  alt="Why Choose Sauce & Toss"
                  className="w-full h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                />

                {/* Rating Badge */}
                <div className="absolute -bottom-3 -right-2 bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl p-2.5 shadow-md flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <Star size={14} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">4.9 / 5.0</p>
                    <p className="text-[10px] text-slate-500">2,000+ Reviews</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* RIGHT SIDE: Feature Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  /* Sharp corners everywhere EXCEPT bottom-right (rounded-br-3xl) */
                  className="group relative bg-white border border-slate-200 rounded-none rounded-br-3xl p-6 shadow-sm hover:shadow-xl hover:border-[#E53935] transition-all duration-300 overflow-hidden"
                >
                  {/* Red Accent Bar at Top */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E53935] to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icon Box */}
                  <div className="w-11 h-11 rounded-none rounded-br-xl bg-red-50 text-[#E53935] flex items-center justify-center group-hover:bg-[#E53935] group-hover:text-white transition-colors duration-300">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#E53935] transition-colors duration-200">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};