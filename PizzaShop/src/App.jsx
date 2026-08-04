import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pizzas" element={<Menu />} />
      <Route path="/orders" element={<div className="p-10 text-center font-bold text-xl">My Orders Coming Soon! 📦</div>} />
      <Route path="/cart" element={<div className="p-10 text-center font-bold text-xl">Cart Page Coming Soon! 🛒</div>} />
    </Routes>
  );
}

export default App;