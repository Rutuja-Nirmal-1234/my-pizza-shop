import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import newlogo from "../../assets/images/newlogo.avif";
import { LogOut, User } from "lucide-react";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Get user info from Redux store
  const { userInfo } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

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

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center gap-4">
          {userInfo ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                <User size={16} className="text-[#E53935]" />
                <span className="text-xs font-bold text-slate-800">
                  Hi, {userInfo.name?.split(" ")[0]}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs font-bold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-full transition"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-[#E53935] border border-[#E53935] px-5 py-2 rounded-full font-semibold hover:bg-[#E53935] hover:text-white transition text-sm"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-[#E53935] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#c62828] transition text-sm shadow-md shadow-red-100"
              >
                Signup
              </Link>
            </>
          )}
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
        <div className="md:hidden bg-white border-t px-6 py-5 shadow-lg">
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

            <hr className="border-slate-100 my-1" />

            {userInfo ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl">
                  <User size={16} className="text-[#E53935]" />
                  <span className="text-xs font-bold text-slate-800">
                    Logged in as {userInfo.name}
                  </span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 text-xs font-bold text-red-600 border border-red-200 bg-red-50 py-2.5 rounded-xl"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="text-center text-[#E53935] border border-[#E53935] py-2.5 rounded-xl font-semibold text-sm"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="text-center bg-[#E53935] text-white py-2.5 rounded-xl font-semibold text-sm shadow-md"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};