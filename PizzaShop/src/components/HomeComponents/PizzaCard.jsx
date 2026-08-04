import { useState } from "react";
import { Star, Plus, Minus, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart } from "../../redux/slices/cartSlice";

export const PizzaCard = ({
  pizza = {
    _id: "1",
    name: "Farmhouse Special",
    description: "Delightful combination of fresh onion, crisp capsicum, juicy tomatoes & grilled mushroom.",
    price: { S: 249, M: 449, L: 699 },
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=80",
    rating: 4.8,
    isVeg: true,
    isBestSeller: true,
  },
}) => {
  const [selectedSize, setSelectedSize] = useState("M");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux se cart state nikal rahe hain
  const { cart } = useSelector((state) => state.cart);
  const pizzaId = pizza._id || pizza.id;

  // Check karein kya ye pizza (current selected size ke sath) already cart me hai
  const cartItem = cart?.items?.find(
    (item) => (item.pizza?._id === pizzaId || item.pizza === pizzaId) && item.size === selectedSize
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  // 1. ADD Button Click
  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(
      addToCart({
        pizzaId: pizzaId,
        quantity: 1,
        size: selectedSize,
      })
    );
  };

  // 2. Plus Click (Quantity Badhana)
  const handleIncrement = (e) => {
    e.stopPropagation();
    dispatch(
      addToCart({
        pizzaId: pizzaId,
        quantity: 1,
        size: selectedSize,
      })
    );
  };

  // 3. Minus Click (Quantity Ghatana)
  const handleDecrement = (e) => {
    e.stopPropagation();
    if (quantity > 1) {
      dispatch(
        addToCart({
          pizzaId: pizzaId,
          quantity: -1,
          size: selectedSize,
        })
      );
    } else {
      // Agar quantity 1 hai aur user ne minus dabaya, toh item cart se nikal jayega aur ADD button wapas aa jayega
      dispatch(removeFromCart(pizzaId));
    }
  };

  const handleCardClick = () => {
    navigate(`/pizza/${pizzaId}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative bg-white border border-slate-200 rounded-none rounded-br-3xl p-4 shadow-sm hover:shadow-xl hover:border-[#E53935] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      
      {/* Top Section: Badges & Image */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3 min-h-[22px]">
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                pizza.isVeg ? "bg-emerald-600" : "bg-red-600"
              }`}
            />
            <span className="text-[11px] font-medium text-slate-600 uppercase">
              {pizza.isVeg ? "Veg" : "Non-Veg"}
            </span>
          </div>

          {pizza.isBestSeller ? (
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Bestseller
            </span>
          ) : (
            <span className="invisible text-[10px] px-2 py-0.5">Bestseller</span>
          )}
        </div>

        <div className="relative w-full h-44 mb-4 flex items-center justify-center overflow-hidden rounded-2xl bg-slate-50">
          <img
            src={pizza.image}
            alt={pizza.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          />
          
          <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-md">
            <Star size={12} className="text-amber-500 fill-amber-500" />
            <span>{pizza.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#E53935] transition-colors duration-200">
          {pizza.name}
        </h3>
        
        <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {pizza.description}
        </p>
      </div>

      {/* Bottom Section: Size Selector, Price & Blinkit Style Counter */}
      <div className="mt-5 pt-3 border-t border-slate-100">
        
        <div className="flex items-center justify-between mb-3" onClick={(e) => e.stopPropagation()}>
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Size:
          </span>
          
          <div className="flex items-center gap-1">
            {["S", "M", "L"].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-7 h-7 text-xs font-bold rounded-lg transition-all ${
                  selectedSize === size
                    ? "bg-[#E53935] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] text-slate-400 font-medium">Price</p>
            <p className="text-xl font-black text-slate-900">
              ₹{typeof pizza.price === "object" ? pizza.price[selectedSize] : pizza.price}
            </p>
          </div>

          {/* Blinkit Style Conditional Rendering: ADD button vs Counter */}
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 bg-[#E53935] hover:bg-[#c62828] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <Plus size={16} />
              <span>ADD</span>
            </button>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center bg-[#E53935] text-white rounded-xl overflow-hidden shadow-md shadow-red-200"
            >
              <button
                onClick={handleDecrement}
                className="px-2.5 py-2 hover:bg-[#c62828] transition-all active:scale-95 flex items-center justify-center"
              >
                <Minus size={14} />
              </button>

              <span className="px-3 text-xs font-black select-none">
                {quantity}
              </span>

              <button
                onClick={handleIncrement}
                className="px-2.5 py-2 hover:bg-[#c62828] transition-all active:scale-95 flex items-center justify-center"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};