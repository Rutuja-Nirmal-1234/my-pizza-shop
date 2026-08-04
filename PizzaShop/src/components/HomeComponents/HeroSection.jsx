import { motion } from "framer-motion";
import newlogo from "../../assets/images/newlogo.avif";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Blur Effects */}
      <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-orange-200 opacity-40 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red-200 opacity-30 blur-3xl"></div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Tag */}
          <p className="font-semibold uppercase tracking-[0.25em] text-[#E53935]">
            🍕 Crafted Fresh • Served Hot
          </p>

          {/* Heading */}
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl lg:text-6xl">
            Every Slice
            <br />
            <span className="text-[#E53935]">
              Tells A Delicious Story.
            </span>
          </h1>

          {/* Brand Line */}
          <p className="mt-5 text-xl italic font-semibold text-[#3E2723]">
            “From Our Toss To Your Table.” 🍕
          </p>

          {/* Description */}
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Handcrafted pizzas made with premium cheese, rich signature
            sauce, and farm-fresh ingredients—baked to perfection for every
            craving. Every bite is warm, flavorful, and made to bring people
            together.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-[#E53935] px-8 py-3 font-semibold text-white shadow-lg transition"
            >
              🍕 Order Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border-2 border-[#E53935] px-8 py-3 font-semibold text-[#E53935] transition hover:bg-[#E53935] hover:text-white"
            >
              Explore Menu
            </motion.button>
          </div>

          {/* Feature Badges */}
          <div className="mt-10 flex flex-wrap gap-4">
            <div className="rounded-full bg-white px-5 py-3 shadow-md">
              ⭐ <span className="font-semibold">4.9 Rating</span>
            </div>

            <div className="rounded-full bg-white px-5 py-3 shadow-md">
              🚚 <span className="font-semibold">30 Min Delivery</span>
            </div>

            <div className="rounded-full bg-white px-5 py-3 shadow-md">
              🧀 <span className="font-semibold">Fresh Ingredients</span>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="relative flex justify-center"
        >
          {/* Orange Circle */}
          <div className="absolute h-96 w-96 rounded-full bg-orange-100"></div>

          {/* Chef Image */}
          <img
            src={newlogo}
            alt="Pizza Chef"
            className="relative z-10 w-[320px] object-contain md:w-[430px]"
          />

          {/* Floating Pizza */}
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute left-5 top-5 text-5xl"
          >
            🍕
          </motion.div>

          {/* Floating Cheese */}
          <motion.div
            animate={{
              y: [0, 15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
            }}
            className="absolute bottom-10 right-4 text-4xl"
          >
            🧀
          </motion.div>

          {/* Floating Fire */}
          <motion.div
            animate={{
              rotate: [0, 20, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute right-8 top-20 text-4xl"
          >
            🔥
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};