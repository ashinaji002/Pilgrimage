import { motion } from "motion/react";
import { Church, Heart, MapPin, Calendar, ArrowRight, Menu, X, Facebook, Instagram, Youtube } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/src/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Our Story", path: "/history" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Church className="w-8 h-8 text-stone-800" />
            <span className="font-serif text-xl font-bold tracking-tight text-stone-900">St. Thomas</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-stone-900",
                  location.pathname === link.path ? "text-stone-900 underline underline-offset-8" : "text-stone-500"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/services"
              className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition-all"
            >
              Service Times
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-stone-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-stone-200 px-4 py-6 space-y-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-stone-600"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-stone-900 text-white py-3 rounded-xl font-medium"
          >
            Service Times
          </Link>
        </motion.div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Church className="w-8 h-8 text-stone-800" />
              <span className="font-serif text-2xl font-bold tracking-tight text-stone-900">St. Thomas Syro Malabar Pilgrim Church</span>
            </Link>
            <p className="text-stone-500 max-w-sm leading-relaxed">
              A community of faith, hope, and love. Join us as we grow together in Christ and serve our neighbors with joy.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-stone-500">
              <li><Link to="/" className="hover:text-stone-900 transition-colors">Home</Link></li>
              <li><Link to="/history" className="hover:text-stone-900 transition-colors">Our Story</Link></li>
              <li><Link to="/donations" className="hover:text-stone-900 transition-colors">Donations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-900 mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-600 hover:text-stone-900 transition-all shadow-sm"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-600 hover:text-stone-900 transition-all shadow-sm"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-white rounded-full border border-stone-200 text-stone-600 hover:text-stone-900 transition-all shadow-sm"><Youtube size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-400 text-sm">
          <p>© 2024 St Thomas Community Church. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-stone-600">Privacy Policy</a>
            <a href="#" className="hover:text-stone-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
