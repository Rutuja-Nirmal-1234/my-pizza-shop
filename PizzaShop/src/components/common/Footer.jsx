import newlogo from "../../assets/images/newlogo.avif";
import { Phone, Mail, MapPin, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[#E53935] text-white pt-16 pb-8">
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/20">
          
          {/* Brand Info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={newlogo}
                alt="Sauce & Toss Logo"
                // Added a white background to the logo so it pops perfectly on the red footer
                className="w-12 h-12 object-contain bg-white rounded-full p-1 shadow-sm" 
              />
              <h2 className="text-xl font-black text-white tracking-wide">
                Sauce & Toss
              </h2>
            </div>
            <p className="mt-4 text-xs text-red-100 leading-relaxed font-medium">
              Handcrafted artisanal pizzas baked in stone ovens using 100% real mozzarella and farm-fresh ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 drop-shadow-sm">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-red-100 font-medium">
              <li><a href="/" className="hover:text-amber-200 transition-colors">Home</a></li>
              <li><a href="/pizzas" className="hover:text-amber-200 transition-colors">Full Menu</a></li>
              <li><a href="/orders" className="hover:text-amber-200 transition-colors">My Orders</a></li>
              <li><a href="/cart" className="hover:text-amber-200 transition-colors">Cart</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 drop-shadow-sm">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-xs text-red-100 font-medium">
              <li><strong className="text-white">Mon - Fri:</strong> 11:00 AM - 11:00 PM</li>
              <li><strong className="text-white">Sat - Sun:</strong> 11:00 AM - 12:00 AM</li>
              <li className="text-amber-200 font-bold mt-2">🛵 Night Delivery Available</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 drop-shadow-sm">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-xs text-red-100 font-medium">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-amber-200" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-amber-200" />
                <span>support@sauceandtoss.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-amber-200 mt-0.5" />
                <span>Main Street, Foodie Avenue, City</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-red-200 font-medium gap-4">
          <p>© {new Date().getFullYear()} Sauce & Toss Pizza. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={14} className="fill-white text-white" /> for Pizza Lovers
          </p>
        </div>

      </div>
    </footer>
  );
};