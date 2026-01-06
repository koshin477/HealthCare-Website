import React from "react";

const HeroSection = () => {
  return (
    <div className="text-sm text-gray-400 mb-4">
      <ul className="flex flex-wrap gap-2 items-center">
        <li>
          <a
            href="/"
            className="hover:text-yellow-500 transition-colors duration-300"
          >
            Home
          </a>
        </li>

        <li>
          <span className="mx-1">/</span>
        </li>

        <li>
          <a
            href="/clinic"
            className="hover:text-yellow-500 transition-colors duration-300"
          >
            Clinic Detail
          </a>
        </li>

        <li>
          <span className="mx-1">/</span>
        </li>

        <li>
          <a
            href="/services"
            className="hover:text-black transition-colors duration-300"
          >
            Clinic Services
          </a>
        </li>
      </ul>
    </div>
  );
};

export default HeroSection;
