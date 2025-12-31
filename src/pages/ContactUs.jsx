import React from "react";
import contactImg from "../assets/contact.png";

export default function ContactUs() {
  return (
    <>
 

      <main className="bg-gray-50">
        {/* HEADER */}
        <section className="max-w-7xl mx-auto px-6 py-14">
          <h1 className="text-4xl font-semibold mb-2">Contact Us</h1>
          <p className="text-gray-600 max-w-xl">
            Have questions or need support? Our clinic team is always here to help you.
          </p>
        </section>

        {/* CONTENT */}
        <section className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT */}
          <div className="space-y-8">
            {/* IMAGE */}
            <div className="relative">
              <img
                src={contactImg}
                alt="Clinic"
                className="rounded-2xl shadow-md"
              />
              <div className="absolute inset-0 rounded-2xl bg-black/20"></div>
            </div>

            {/* INFO CARDS */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-1">Our Address</h3>
                <p className="text-gray-600 text-sm">
                  Bery Bithoor Road, Near Kalyanpur, Kanpur
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-gray-600 text-sm">
                  +880 1234 567 890
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-gray-600 text-sm">
                  support@cliniccare.com
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-1">Working Hours</h3>
                <p className="text-gray-600 text-sm">
                  Mon – Sat : 07:00 AM – 09:00 PM
                </p>
              </div>
            </div>

            {/* MAP */}
            <iframe
              title="clinic-map"
              className="w-full h-64 rounded-xl border"
              src="https://www.google.com/maps?q=Delhi&output=embed"
            ></iframe>
          </div>

          {/* RIGHT – FORM */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-semibold mb-2">
              Send Us a Message
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Fill out the form and our team will get back to you shortly.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message here..."
                  className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none resize-none"
                />
              </div>

              <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition">
                Send Message
              </button>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
