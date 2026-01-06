import React from "react";

export default function CartItems() {
  return (
    <section>
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-400 mb-6 flex flex-wrap items-center gap-1">
        <a href="/" className="hover:text-yellow-500 transition-colors">
          Home
        </a>
        <span>/</span>
        <a href="/cart" className="hover:text-yellow-500 transition-colors">
          Add to cart
        </a>
        <span>/</span>
        <span className="text-gray-600">Payment</span>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-semibold mb-6">
        Add to cart
        <span className="ml-2 text-sm bg-gray-200 px-2 py-1 rounded">2</span>
      </h2>

      {/* Cart Item 1 */}
      <div className="bg-white border rounded-xl p-5 mb-4 flex justify-between">
        <div>
          <h3 className="font-semibold">Cardiology</h3>
          <p className="text-sm text-gray-500">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Price</p>
          <p className="font-semibold">599.00</p>
        </div>
      </div>

      {/* Cart Item 2 */}
      <div className="bg-white border rounded-xl p-5 mb-4 flex justify-between">
        <div>
          <h3 className="font-semibold">Dermatology</h3>
          <p className="text-sm text-gray-500">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Price</p>
          <p className="font-semibold">599.00</p>
        </div>
      </div>

      {/* Coupon & Total */}
      <div className="flex gap-4 mt-6">
        <input
          placeholder="Enter coupon code..."
          className="flex-1 border rounded-lg px-4 py-3"
        />
        <div className="bg-white border rounded-lg px-6 py-3 font-semibold">
          Total: 1,198.00
        </div>
      </div>
    </section>
  );
}
