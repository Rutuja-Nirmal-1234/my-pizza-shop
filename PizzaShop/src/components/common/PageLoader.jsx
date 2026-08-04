import { motion } from "framer-motion";

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center">
      
      {/* Animated Rotating Pizza / Pulse Effect */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-20 h-20 bg-red-50 border-4 border-[#E53935] rounded-full flex items-center justify-center shadow-xl text-3xl"
      >
        🍕
      </motion.div>

      {/* Brand Text */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-5 text-2xl font-black text-slate-900 tracking-wider"
      >
        Sauce & <span className="text-[#E53935]">Toss</span>
      </motion.h2>

      <p className="mt-1 text-xs font-semibold text-slate-400 tracking-widest uppercase">
        Baking Freshness...
      </p>

    </div>
  );
};