import { useState } from "react";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
} from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";


import CartItems from "../components/payment/Items";
import CardPreview from "../components/payment/CardPreview";
import CardForm from "../components/payment/CardForm";
import PaymentMethods from "../components/payment/PaymentMethod";

export default function PaymentPage() {
  const [openCardForm, setOpenCardForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <CartItems />

        <div>
          <h2 className="text-2xl font-semibold mb-6">Payment Details</h2>

          <section className="bg-white p-6 rounded-2xl shadow-lg">
            <p className="font-medium mb-4">Debit Card</p>

            {/* Card Type Icons */}
            <div className="flex gap-3 mb-6">
              <div className="border rounded-lg w-14 h-10 flex items-center justify-center text-xl text-[#1A1F71]">
                <FaCcVisa />
              </div>
              <div className="border rounded-lg w-14 h-10 flex items-center justify-center text-xl text-[#EB001B]">
                <FaCcMastercard />
              </div>
              <div className="border rounded-lg w-14 h-10 flex items-center justify-center text-xl text-[#003087]">
                <FaCcPaypal />
              </div>
              <div className="border rounded-lg w-14 h-10 flex items-center justify-center text-xl text-[#2E77BC]">
                <FaCcAmex />
              </div>
            </div>

            <CardPreview />

            {/* Add New Card */}
            <div className="mb-6">
              <button
                onClick={() => setOpenCardForm(!openCardForm)}
                className="text-blue-600 font-medium hover:underline mb-4 flex items-center gap-1"
              >
                Add new card <FiChevronRight />
              </button>

              {openCardForm && <CardForm />}
            </div>

            <PaymentMethods />

            <a href="/appointment">
              <button className="w-full bg-black text-white py-3 rounded-xl mt-6">
                Pay Now
              </button>
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
