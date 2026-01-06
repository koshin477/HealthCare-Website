import React from "react";

export default function InfoCards() {
  return (
    <div className="grid sm:grid-cols-2 gap-6">
      
      {/* Card 1 */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="font-semibold mb-1">Our Address</h3>
        <p className="text-gray-600 text-sm">
          Bery Bithoor Road, Near Kalyanpur, Kanpur
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="font-semibold mb-1">Phone</h3>
        <p className="text-gray-600 text-sm">+880 1234 567 890</p>
      </div>

      {/* Card 3 */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="font-semibold mb-1">Email</h3>
        <p className="text-gray-600 text-sm">support@cliniccare.com</p>
      </div>

      {/* Card 4 */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="font-semibold mb-1">Working Hours</h3>
        <p className="text-gray-600 text-sm">Mon – Sat : 07:00 AM – 09:00 PM</p>
      </div>

    </div>
  );
}
