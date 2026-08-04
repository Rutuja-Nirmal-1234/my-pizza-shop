import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import newlogo from "../../assets/images/newlogo.avif";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Active Link Styling Function
  const activeClass = ({ isActive }) =>
    isActive
      ? "text-[#E53935] font-bold underline underline-offset-8 decoration-2 decoration-[#E53935]"
      : "text-gray-700 hover:text-[#E53935] font-medium transition-colors";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo - Link to Home */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={newlogo}
            alt="Sauce & Toss Logo"
            className="w-14 h-14 md:w-16 md:h-16 object-contain"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#E53935]">
              Sauce & Toss
            </h1>
            <p className="hidden sm:block text-xs text-[#3E2723]">
              Fresh • Cheesy • Delicious
            </p>
          </div>
        </Link>

        {/* Desktop Menu Routing Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={activeClass}>
            Home
          </NavLink>

          <NavLink to="/pizzas" className={activeClass}>
            Menu
          </NavLink>

          <NavLink to="/orders" className={activeClass}>
            My Orders
          </NavLink>

          <NavLink to="/cart" className={activeClass}>
            🛒 Cart
          </NavLink>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-[#E53935] border border-[#E53935] px-5 py-2 rounded-full font-semibold hover:bg-[#E53935] hover:text-white transition">
            Login
          </button>

          <button className="bg-[#E53935] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#c62828] transition">
            Signup
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-[#E53935]"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Nav Links */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-5">
          <div className="flex flex-col gap-5">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={activeClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/pizzas"
              onClick={() => setOpen(false)}
              className={activeClass}
            >
              Menu
            </NavLink>

            <NavLink
              to="/orders"
              onClick={() => setOpen(false)}
              className={activeClass}
            >
              My Orders
            </NavLink>

            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className={activeClass}
            >
              🛒 Cart
            </NavLink>

            <button className="text-[#E53935] border border-[#E53935] py-2 rounded-full font-semibold">
              Login
            </button>

            <button className="bg-[#E53935] text-white py-2 rounded-full font-semibold">
              Signup
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};