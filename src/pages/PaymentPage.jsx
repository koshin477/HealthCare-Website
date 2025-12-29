import { useState } from "react";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PaymentPage = () => {
  const [openCardForm, setOpenCardForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Add to Cart */}
        <section>
          <p className="text-sm text-gray-400 mb-6">
            Home / Add to cart / Payment
          </p>

          <h2 className="text-2xl font-semibold mb-6">
            Add to cart
            <span className="ml-2 text-sm bg-gray-200 px-2 py-1 rounded">
              2
            </span>
          </h2>

          {[1, 2].map((i) => (
            <div
              key={i}
              className="bg-white border rounded-xl p-5 mb-4 flex justify-between"
            >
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
          ))}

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

        {/* Payment Details */}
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

            {/* Card Preview */}
            <div className="bg-linear-to-r from-pink-200 to-teal-400 rounded-xl p-5 text-white mb-6">
              <p className="text-sm opacity-90">ADR Bank</p>

              <p className="text-xl tracking-widest my-5">
                8763 2736 9873 0329
              </p>

              <div className="flex justify-between items-end text-sm">
                <div>
                  <p className="opacity-70">Card Holder Name</p>
                  <p className="font-medium">Abhay Sign</p>
                </div>

                <div>
                  <p className="opacity-70">Expired Date</p>
                  <p className="font-medium">10/28</p>
                </div>

                <FaCcMastercard className="text-3xl text-[#F79E1B]" />
              </div>
            </div>

            {/* Add new card + Vertical Popup */}
            {/* Add new card + Vertical Popup */}
{/* Add new card + Vertical Popup */}
<div className="mb-6">
  <button
    onClick={() => setOpenCardForm(!openCardForm)}
    className="text-blue-600 font-medium hover:underline mb-4"
  >
    Add new card &gt;
  </button>

  {openCardForm && (
    <div className="mt-4 w-full bg-white border rounded-2xl shadow-xl p-6">
      {/* Card Number */}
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

      {/* Expiry & CVC */}
      <div className="grid grid-cols-2 gap-4 mb-4"> <div> 
      <label className="text-sm font-medium">Expiry</label> 
      <input className="w-full border rounded-lg px-4 py-3 mt-2" placeholder="MM / YY" /> </div> 
      <div> 
      <label className="text-sm font-medium">CVC</label> 
      <input className="w-full border rounded-lg px-4 py-3 mt-2" placeholder="CVC" /> </div> 
      </div> 
      
      {/* Country & Postal */} 
      <div className="grid grid-cols-2 gap-4 mb-6"> <div> 
      <label className="text-sm font-medium">Country</label> 
      <select className="w-full border rounded-lg px-4 py-3 mt-2"> 
      <option>India</option> 
      </select> 
      </div> 

      <div> 
      <label className="text-sm font-medium">Postal code</label> 
      <input className="w-full border rounded-lg px-4 py-3 mt-2" placeholder="90210" /> </div> 
      </div>
      
      <button className="w-full bg-black text-white py-3 rounded-xl">
        Save Card
      </button>
    </div>
  )}
</div>



            {/* Other Methods */}
            <div className="space-y-4  text-sm font-medium">
              <div className="border-t pt-4">Google Pay</div>
              <div className="border-t pt-4">Credit Card</div>
              <div className="border-t pt-4">Net Banking</div>
            </div>
            <a href="http://localhost:5173/appointment">
            <button className="w-full bg-black text-white py-3 rounded-xl mt-6">
              Pay Now
            </button>
            </a>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentPage;
