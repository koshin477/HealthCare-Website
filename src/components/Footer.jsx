
import Doctor from "../assets/footerlogo.png";
import {FaFacebookF,FaTwitter,FaInstagram,FaLinkedinIn,} from "react-icons/fa";

const Footer = () => {
  return (
  <footer className="bg-gray-900 text-gray-400 mt-16">
  <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 text-sm mb-6">

        {/* 1. Brand / About */}
        <div>
          <img
                    src={Doctor}
                    alt="Medical Logo"
                    className="w-100 h-10 object-contain mb-6"
                  />
          <p className="leading-relaxed ">
            Lorem ipsum dolor sit amet consectetur. Eget 
morbi aliquet tristique et accumsan.
          </p>
           <p2 className="leading-relaxed mb-6">
            Made with in India
          </p2>


{/* Center Icons */}
        <div className="flex gap-4">
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-black transition"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-black transition"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-black transition"
          >
            <FaInstagram />
          </a>

          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-black transition"
          >
            <FaLinkedinIn />
          </a>
        </div>
        </div>

        {/* 2 */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            About Health
          </h4>
          <ul className="space-y-2">
          <li><a href="http://localhost:5173/#">Home</a></li>
          <li><a href="#">Press & Media</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Advertise with Us</a></li>
          <li><a href="http://localhost:5173/about#">About us</a></li>
          <li> <a href="http://localhost:5173/contact#">Contact us</a></li>

          </ul>

        </div>

        {/* 3*/}
        <div>
          <h4 className="text-white font-semibold mb-4">
            For Patients
          </h4>
          <ul className="space-y-2">
            <li><a href="http://localhost:5173/signup">Sign Up</a></li>
            <li><a href="http://localhost:5173/login">Log In</a></li>
            <li><a href="#">Subscribe to our blog</a></li>
            <li> <h5 className="text-white font-semibold mb-4">
            For Practices</h5> </li>
            <li><a href="#">List Your Practice</a></li>
            <li><a href="#">Practice Portal</a></li>
            <li><a href="#">Practice Pricing</a></li>
          </ul>
        </div>

        {/* 4 */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            Specialties
          </h4>
          <ul className="space-y-2">
            <li><a href="#">Walk-In Medical Clinic</a></li>
            <li><a href="#">Naturopath</a></li>
            <li><a href="#">Mental Health Practitioner</a></li>
            <li><a href="#">Physiotherapist</a></li>
            <li><a href="#">Optometrist</a></li>
            <li><a href="#">Dietitian</a></li>
            <li><a href="#">Chiropractor</a></li>
            <li><a href="#">Audiologist</a></li>
          </ul>
        </div>

        {/* 5*/}
        <div>
          
          <ul className="space-y-2">
            <li><a href="#">Message Therapist</a></li>
            <li><a href="#">Osteopath</a></li>
            <li><a href="#">Pharmacy</a></li>
            <li><a href="#">Dentist</a></li>
            <li><a href="#">Acupuncturist</a></li>
            <li><a href="#">Occupational Therapist</a></li>
          </ul>
        </div>

      </div>

  <div className="max-w-7xl mx-auto px-6 py-10 text-sm flex items-center justify-between">
    {/* Left side */}
    <p>© Copyright 2023 Health Care</p>

    {/* Right side */}
    <a
      href="#"
      className="hover:text-white transition"
    >
      Terms of Service . Privacy Policy
    </a>

  </div>
</footer>

  );
};

export default Footer;
