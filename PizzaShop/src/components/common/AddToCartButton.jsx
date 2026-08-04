import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../redux/slices/cartSlice";
import { Plus, Minus, ShoppingBag } from "lucide-react";

export const AddToCartButton = ({ pizzaId, size = "M" }) => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  // Cart me check karo ki ye pizza is size ke sath hai ya nahi
  const cartItem = cart?.items?.find(
    (item) => (item.pizza?._id === pizzaId || item.pizza === pizzaId) && item.size === size
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ pizzaId, quantity: 1, size }));
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ pizzaId, quantity: 1, size }));
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (quantity > 1) {
      dispatch(addToCart({ pizzaId, quantity: -1, size }));
    } else {
      dispatch(removeFromCart(pizzaId));
    }
  };

  // Agar cart me nahi hai -> ADD Button
  if (quantity === 0) {
    return (
      <button
        onClick={handleAdd}
        className="flex items-center gap-1.5 bg-[#E53935] hover:bg-[#c62828] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
      >
        <Plus size={16} />
        <span>ADD</span>
      </button>
    );
  }

  // Agar cart me hai -> Blinkit Style Counter `[-] count [+]` (No Remove button!)
  return (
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
  );
};