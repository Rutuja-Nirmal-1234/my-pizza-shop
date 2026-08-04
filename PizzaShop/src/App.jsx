import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"; // 👈 useSelector import karein
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { Login } from "./components/auth/Login";
import { Signup } from "./components/auth/Signup";
import { Navbar } from "./components/common/Navbar";
import { getUserProfile } from "./redux/slices/authSlice";
import { getCart } from "./redux/slices/cartSlice"; // 👈 getCart import karein
import { PizzaDetails } from "./pages/PizzaDetails";

function App() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth); // 👈 check karein user logged-in hai ya nahi

  useEffect(() => {
    // 1. Pehle user profile check karo
    dispatch(getUserProfile());
  }, [dispatch]);

  useEffect(() => {
    // 2. Agar user logged-in hai, tabhi uska cart fetch karo
    if (userInfo) {
      dispatch(getCart());
    }
  }, [dispatch, userInfo]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pizzas" element={<Menu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/pizza/:id" element={<PizzaDetails />} />
          <Route path="/orders" element={<div className="p-10 text-center font-bold text-xl">My Orders Coming Soon! 📦</div>} />
          <Route path="/cart" element={<div className="p-10 text-center font-bold text-xl">Cart Page Coming Soon! 🛒</div>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;