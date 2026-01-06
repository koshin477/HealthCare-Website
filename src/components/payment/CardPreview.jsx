import React from "react";
import { FaCcMastercard } from "react-icons/fa";

export default function CardPreview() {
  return (
    <div className="bg-linear-to-r from-pink-200 to-teal-400 rounded-xl p-5 text-white mb-6">
      <p className="text-sm opacity-90">ADR Bank</p>
      <p className="text-xl tracking-widest my-5">8763 2736 9873 0329</p>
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
  );
}
