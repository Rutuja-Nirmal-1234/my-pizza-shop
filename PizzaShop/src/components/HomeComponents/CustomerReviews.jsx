import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Rohan Sharma",
    role: "Verified Foodie",
    rating: 5,
    comment:
      "The Cheese Burst pizza was mind-blowing! Delivered piping hot within 25 minutes. The crust was crisp and cheese pull was unreal!",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    pizzaOrdered: "Farmhouse Loaded",
  },
  {
    id: 2,
    name: "Ananya Patel",
    role: "Pizza Lover",
    rating: 5,
    comment:
      "Sauce & Toss has officially become my weekend craving spot. Their Peri Peri Chicken Rush is authentic and perfectly seasoned.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    pizzaOrdered: "Peri Peri Chicken Rush",
  },
  {
    id: 3,
    name: "Aarav Mehta",
    role: "Regular Customer",
    rating: 5,
    comment:
      "Super fresh ingredients and extremely friendly delivery. You can actually taste the quality of real mozzarella they use!",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80",
    pizzaOrdered: "Truffle Mushroom Gourmet",
  },
];

export const CustomerReviews = () => {
  return (
    <section className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-red-50 text-[#E53935] border border-red-100">
            Real Reviews
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-black text-slate-900">
            Loved By Pizza Lovers
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Don't just take our word for it—here is what our happy foodies have to say about Sauce & Toss.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-200 rounded-none rounded-br-3xl p-6 shadow-sm hover:shadow-xl hover:border-[#E53935] transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Icon Background Accent */}
              <Quote
                size={40}
                className="absolute top-4 right-4 text-slate-100 -z-0 pointer-events-none"
              />

              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-amber-500 fill-amber-500"
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* User Details & Pizza Ordered */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 relative z-10">
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {review.role}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-semibold bg-red-50 text-[#E53935] px-2 py-1 rounded-md">
                  {review.pizzaOrdered}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};