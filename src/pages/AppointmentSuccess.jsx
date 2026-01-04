import React from "react";
import { Link } from "react-router-dom";

export default function AppointmentSuccess() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 sm:px-6">
      
      {/* Success Icon */}
      <div className="relative mb-8">
        <div
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-yellow-400 
                     flex items-center justify-center shadow-lg
                     transition-transform duration-300 hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 sm:w-10 sm:h-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-yellow-200 animate-pulse"></div>
      </div>

      {/* Text */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
        Thank you for the appointment
      </h1>

      <p className="text-gray-500 max-w-xl leading-relaxed text-sm sm:text-base mb-8">
        Your appointment has been successfully booked. 
        Our team will contact you shortly with further details.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        
        {/* Home Button */}
        <Link to="/">
          <button
            className="px-6 py-3 rounded-lg bg-yellow-400 text-white font-semibold
                       transition-all duration-300
                       hover:bg-yellow-500 hover:shadow-lg hover:-translate-y-1"
          >
            Back to Home
          </button>
        </Link>

        {/* Book Again Button */}
        <Link to="/appointment">
          <button
            className="px-6 py-3 rounded-lg border border-yellow-400 text-yellow-500 font-semibold
                       transition-all duration-300
                       hover:bg-yellow-400 hover:text-white hover:shadow-lg hover:-translate-y-1"
          >
            Book Another Appointment
          </button>
        </Link>

      </div>
    </main>
  );
}
