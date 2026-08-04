import { motion } from "framer-motion";
import { Tag, ArrowRight, Percent } from "lucide-react";

export const SpecialOffers = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-r from-[#E53935] to-orange-600 p-8 md:p-12 text-white shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Background Decorative Circle */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />

          {/* Offer Text */}
          <div className="max-w-xl z-10 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-white/20 backdrop-blur-md text-white border border-white/20 mb-4">
              <Tag size={14} /> Limited Period Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
              Get Flat 20% OFF <br />
              <span className="text-amber-200">On Your First Order!</span>
            </h2>
            <p className="mt-3 text-red-100 text-sm md:text-base">
              Use promo code <span className="font-mono font-bold bg-white text-[#E53935] px-2 py-0.5 rounded-md">TOSS20</span> at checkout and enjoy piping hot pizza delivered in 30 minutes.
            </p>
          </div>

          {/* CTA Button */}
          <div className="z-10 flex-shrink-0">
            <a
              href="/pizzas"
              className="inline-flex items-center gap-2 bg-white text-[#E53935] hover:bg-amber-100 px-7 py-3.5 rounded-full font-black text-sm shadow-xl hover:shadow-2xl transition-all active:scale-95"
            >
              <span>Claim Discount</span>
              <ArrowRight size={18} />
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
};