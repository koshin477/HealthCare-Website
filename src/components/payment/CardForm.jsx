import React from "react";
import { FaCcVisa, FaCcMastercard, FaCcAmex } from "react-icons/fa";

export default function CardForm() {
  return (
    <div className="mt-4 w-full bg-white border rounded-2xl shadow-xl p-6">
      <div className="mb-4">
        <label className="text-sm font-medium">Card number</label>
        <div className="relative mt-2">
          <input
            className="w-full border rounded-lg px-4 py-3 pr-20"
            placeholder="1234 1234 1234 1234"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2 text-lg">
            <FaCcVisa className="text-[#1A1F71]" />
            <FaCcMastercard className="text-[#EB001B]" />
            <FaCcAmex className="text-[#2E77BC]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-sm font-medium">Expiry</label>
          <input
            className="w-full border rounded-lg px-4 py-3 mt-2"
            placeholder="MM / YY"
          />
        </div>
        <div>
          <label className="text-sm font-medium">CVC</label>
          <input
            className="w-full border rounded-lg px-4 py-3 mt-2"
            placeholder="CVC"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm font-medium">Country</label>
          <select className="w-full border rounded-lg px-4 py-3 mt-2">
            <option>India</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Postal code</label>
          <input
            className="w-full border rounded-lg px-4 py-3 mt-2"
            placeholder="90210"
          />
        </div>
      </div>

      <button className="w-full bg-black text-white py-3 rounded-xl">
        Save Card
      </button>
    </div>
  );
}
