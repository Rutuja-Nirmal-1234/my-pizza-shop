import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { Login } from "./components/auth/Login";
import { Signup } from "./components/auth/Signup";
import { Navbar } from "./components/common/Navbar";
import { getUserProfile } from "./redux/slices/authSlice";

function App() {
  const dispatch = useDispatch();

  // App load hote hi check karega ki user pehle se logged-in hai ya nahi
  useEffect(() => {
    dispatch(getUserProfile());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar poori app me visible rahega */}
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pizzas" element={<Menu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/orders" element={<div className="p-10 text-center font-bold text-xl">My Orders Coming Soon! 📦</div>} />
          <Route path="/cart" element={<div className="p-10 text-center font-bold text-xl">Cart Page Coming Soon! 🛒</div>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;