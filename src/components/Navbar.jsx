import { useState } from "react";
import Doctor from "../assets/logo-medicalname.png";
import { FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">


        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="/">Home</a>
          <a href="/clinic">Clinics</a>
          <a href="/services">Services</a>
          <a href="/about">About us</a>
          <a href="/contact">Contact us</a>
        </nav>


        <img
          src={Doctor}
          alt="Medical Logo"
          className="
            w-32 h-8        
            sm:w-36 sm:h-9  
            md:w-44 md:h-10 
            object-contain
          "
        />



        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-4">
          {/* Cart */}
          <button className="relative p-2 rounded-full hover:bg-gray-100">
            <FiShoppingBag className="text-xl text-gray-700" />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </button>

          {/* Heart */}
          <button className="p-2 rounded-full hover:bg-gray-100">
            <FiHeart className="text-xl text-gray-700" />
          </button>

          <a href="/login" className="text-sm">Login</a>

          <a
            href="/payment"
            className="bg-black text-white px-4 py-2 rounded-lg text-sm"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 text-sm">
          <a href="/" className="block">Home</a>
          <a href="/clinic" className="block">Clinics</a>
          <a href="/services" className="block">Services</a>
          <a href="/about" className="block">About us</a>
          <a href="/contact" className="block">Contact us</a>

          <hr />

          <div className="flex items-center gap-4">
            <FiShoppingBag className="text-xl" />
            <FiHeart className="text-xl" />
            <a href="/login">Login</a>
          </div>

          <a
            href="/payment"
            className="block text-center bg-black text-white py-2 rounded-lg"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
