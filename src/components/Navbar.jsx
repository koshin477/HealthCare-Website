import Doctor from "../assets/logo-medicalname.png";
import { FiHeart, FiShoppingBag } from "react-icons/fi";

const Navbar = () => {
  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="http://localhost:5173/#">Home</a>
          <a href="http://localhost:5173/clinic#">Clinics</a>
          <a href="http://localhost:5173/services#">Services</a>
          <a href="http://localhost:5173/about#">About us</a>
          <a href="http://localhost:5173/contact#">Contact us</a>
        </nav>

        {/* USE IMPORTED IMAGE */}
        <img
          src={Doctor}
          alt="Medical Logo"
          className="w-100 h-10 object-contain"
        />


          <div className="flex items-center gap-4">

          {/* Cart Icon */}
          <button className="relative p-2 rounded-full hover:bg-gray-100">
          <FiShoppingBag className="text-xl text-gray-700" />

          {/* Badge (optional – cart count) */}
          <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
           2
           </span>
          </button>
          {/* Heart Icon */}
          <button className="relative p-2 rounded-full hover:bg-gray-100">
          <FiHeart className="text-xl text-gray-700" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm cursor-pointer">
            <a href="http://localhost:5173/login">Login</a>
            </span>
          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
            <a href="http://localhost:5173/payment">Book Now</a>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
