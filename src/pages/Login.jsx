import React from "react";
import { Link } from "react-router-dom";
import leftImage from "../assets/left.png"; 


export default function Login() {
  return (
    <>
      <main className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2">

          {/* LEFT IMAGE SECTION */}
          <div className="hidden md:flex relative">
            <img
              src={leftImage}
              alt="Clinic"
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
              <h2 className="text-white text-3xl font-semibold mb-2">
                Your Health, Our Priority
              </h2>
              <p className="text-gray-200 text-sm">
                Book appointments, manage schedules and consult trusted clinics.
              </p>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <h1 className="text-3xl font-semibold mb-1">
              Welcome Back 👋
            </h1>
            <p className="text-gray-500 mb-8">
              Login to continue booking appointments
            </p>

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
            <div className="mb-2">
              <label className="text-sm text-gray-600">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            {/* Forgot password */}
            <div className="text-right mb-6">
              <Link
                to="/forgot-password"
                className="text-sm text-gray-600 hover:text-black"
              >
                Forgot password?
              </Link>
            </div>

            {/* Button */}
            <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition mb-4">
              Login
            </button>

            {/* Signup */}
            <p className="text-sm text-center text-gray-500">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-black font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
