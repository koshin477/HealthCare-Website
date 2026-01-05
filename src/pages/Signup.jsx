import React from "react";
import { Link } from "react-router-dom";
import signupImage from "../assets/signup.png"; 

export default function Signup() {
  return (
    <>
      <main className="min-h-[60vh] flex items-center justify-center px-4 bg-gray-50">
        <div className="w-full max-w-5xl  bg-white rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2">

          {/* LEFT IMAGE SECTION */}
          <div className="hidden h-150 md:flex mt-10 relative">
            <img
              src={signupImage}
              alt="Clinic"
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
              <h2 className="text-white text-3xl font-semibold mb-2">
                Join Our Healthcare Network
              </h2>
              <p className="text-gray-200 text-sm">
                Create an account to book appointments and consult clinics easily.
              </p>
            </div>
          </div>

          {/* RIGHT SIGNUP FORM */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <h1 className="text-3xl font-semibold mb-1">
              Create Account ✨
            </h1>
            <p className="text-gray-500 mb-8">
              Sign up to get started with your healthcare journey
            </p>

            {/* Full Name */}
            <div className="mb-4">
              <label className="text-sm text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="text-sm text-gray-600">Password</label>
              <input
                type="password"
                placeholder="Create a strong password"
                className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            {/* Sign Up Button */}
            <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition mb-4">
              Sign Up
            </button>

            {/* Login link */}
            <p className="text-sm text-center text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-black font-medium hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </main>

    </>
  );
}
