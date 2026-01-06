import { Search, List, Handshake } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="bg-[#F3FAFF] py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
          How it works
        </p>

        <h2 className="text-4xl font-bold text-gray-900 max-w-2xl mb-16">
          Three Easy Steps to Book Doctor's Appointment Online
        </h2>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div>
            <Search size={36} className="text-gray-600 mb-6" />
            <h3 className="font-semibold text-gray-900 mb-2">
              1. Search For Care
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Enter your location and search for in-person or virtual care
              appointments.
            </p>
          </div>

          {/* Step 2 */}
          <div>
            <List size={36} className="text-gray-600 mb-6" />
            <h3 className="font-semibold text-gray-900 mb-2">
              2. Compare Providers
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              See a list and map of providers in your area. Compare their
              services and availability to find the best option for you.
            </p>
          </div>

          {/* Step 3 */}
          <div>
            <Handshake size={36} className="text-gray-600 mb-6" />
            <h3 className="font-semibold text-gray-900 mb-2">
              3. Book an Appointment
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Once you’ve selected a provider you can immediately make a
              booking. Access the care you need in minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
