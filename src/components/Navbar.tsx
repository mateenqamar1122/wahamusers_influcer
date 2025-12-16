import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-white/95 via-gray-50/95 to-white/95 backdrop-blur-md border-b border-gray-100/50"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <img src="/WahmUsers.svg" alt="Wahamusers Logo" className="h-32" />
            </motion.div>
          </Link>

          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              to="/creators"
              className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:text-black transition-all"
            >
              For Creators
            </Link>
            <Link
              to="/brands"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-medium shadow-lg"
            >
              For Brands
            </Link>
            <Link to="/blog" className="text-sm font-medium text-gray-600 hover:text-black">Blog</Link>
            <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-black">About</Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black">
              <Globe size={18} />
              <span>En</span>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="ml-1">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Book a Demo
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}

            className="md:hidden pb-6 bg-gradient-to-b from-white/95 to-gray-50/95 backdrop-blur-md border-t border-gray-200"
          >
            <div className="flex flex-col gap-4 px-4">
              <Link to="/creators" className="font-medium text-gray-600">For Creators</Link>
              <Link to="/brands" className="font-medium text-white bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full inline-block">For Brands</Link>
              <Link to="/blog" className="font-medium text-gray-600">Blog</Link>
              <Link to="/about" className="font-medium text-gray-600">About</Link>
              <div className="h-px bg-gray-200 my-2" />
              <button className="flex items-center gap-2 font-medium text-gray-600">
                <Globe size={18} />
                <span>English</span>
              </button>
              <button className="bg-black text-white px-6 py-2 rounded-full font-medium">
                Book a Demo
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
