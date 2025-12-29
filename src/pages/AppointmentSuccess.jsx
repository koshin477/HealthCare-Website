import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AppointmentSuccess() {
  return (
    <>
      <Navbar />

      {/* Main Content */}
      <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        {/* Success Icon */}
        <div className="relative mb-8">
          <div className="w-28 h-28 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-white"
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
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Thank you for the appointment
        </h1>

        <p className="text-gray-500 max-w-xl leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy.
        </p>
      </main>

      <Footer />
    </>
  );
}
