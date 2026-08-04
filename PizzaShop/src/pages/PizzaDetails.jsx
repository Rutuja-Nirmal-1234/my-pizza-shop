import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, ArrowLeft, Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/slices/cartSlice";
import { API } from "../services/api";

export const PizzaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [pizza, setPizza] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [loading, setLoading] = useState(true);

  // Redux cart se check karenge ki kya ye pizza (same size ke sath) already cart me hai
  const { cart } = useSelector((state) => state.cart);

  const cartItem = cart?.items?.find(
    (item) => (item.pizza?._id === id || item.pizza === id) && item.size === selectedSize
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  useEffect(() => {
    const fetchPizzaDetails = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/pizzas/${id}`);
        setPizza(response.data);
      } catch (error) {
        console.error("Error fetching pizza details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPizzaDetails();
  }, [id]);

  const handleAdd = () => {
    dispatch(
      addToCart({
        pizzaId: id,
        quantity: 1,
        size: selectedSize,
      })
    );
  };

  const handleIncrement = () => {
    dispatch(
      addToCart({
        pizzaId: id,
        quantity: 1,
        size: selectedSize,
      })
    );
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      dispatch(
        addToCart({
          pizzaId: id,
          quantity: -1,
          size: selectedSize,
        })
      );
    } else {
      dispatch(removeFromCart(id));
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-lg font-bold text-slate-500 animate-pulse">Loading delicious pizza...</p>
      </div>
    );
  }

  if (!pizza) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Pizza Not Found</h2>
        <button
          onClick={() => navigate("/pizzas")}
          className="bg-[#E53935] text-white px-4 py-2 rounded-xl text-sm font-bold"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 w-full flex-grow">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#E53935] mb-6 transition-colors"
      >
        <ArrowLeft size={18} />
        <span>Back to Menu</span>
      </button>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left: Pizza Image */}
        <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden bg-slate-50 shadow-inner">
          <img
            src={pizza.image}
            alt={pizza.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-sm font-bold text-slate-800 flex items-center gap-1.5 shadow-md">
            <Star size={16} className="text-amber-500 fill-amber-500" />
            <span>{pizza.rating}</span>
          </div>
        </div>

        {/* Right: Pizza Details & Actions */}
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                  pizza.isVeg ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                }`}
              >
                {pizza.isVeg ? "Veg" : "Non-Veg"}
              </span>

              {pizza.isBestSeller && (
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Bestseller
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-3">
              {pizza.name}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {pizza.description}
            </p>

            {/* Size Selector */}
            <div className="mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Select Size:
              </span>
              <div className="flex items-center gap-2">
                {["S", "M", "L"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
                      selectedSize === size
                        ? "bg-[#E53935] text-white shadow-md shadow-red-500/20"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price & Blinkit Style Counter / Add Button */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Total Price</p>
              <p className="text-3xl font-black text-slate-900">
                ₹{typeof pizza.price === "object" ? pizza.price[selectedSize] : pizza.price}
              </p>
            </div>

            {/* Dynamic Action: ADD Button or [-] count [+] Counter */}
            {quantity === 0 ? (
              <button
                onClick={handleAdd}
                className="flex items-center gap-2 bg-[#E53935] hover:bg-[#c62828] text-white px-6 py-3.5 rounded-2xl text-sm font-bold shadow-lg shadow-red-500/30 transition-all active:scale-95"
              >
                <Plus size={18} />
                <span>ADD</span>
              </button>
            ) : (
              <div className="flex items-center bg-[#E53935] text-white rounded-2xl overflow-hidden shadow-lg shadow-red-500/30">
                <button
                  onClick={handleDecrement}
                  className="px-4 py-3.5 hover:bg-[#c62828] transition-all active:scale-95 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>

                <span className="px-4 text-sm font-black select-none">
                  {quantity}
                </span>

                <button
                  onClick={handleIncrement}
                  className="px-4 py-3.5 hover:bg-[#c62828] transition-all active:scale-95 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};