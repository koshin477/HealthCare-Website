import React, { useRef } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import medical1 from "/src/assets/medical1.png";
import medical2 from "/src/assets/medical2.png";
import medical3 from "/src/assets/medical3.png";

const SpecialtySection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      if (direction === "left")
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      else
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-light-blue-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Find care by specialty
            </h2>
            <p className="text-gray-500">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {/* Arrow Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border flex items-center justify-center"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
        >
          {/* Card 1 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical1}
              alt="Model Homeo Clinic"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Model Homeo Clinic</h3>
              <p className="text-sm text-gray-500">
                Bithoor Rd, Singhpur, Kanpur, Northern Rly Colony
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical2}
              alt="Bhagirati Clinic"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Bhagirati Clinic</h3>
              <p className="text-sm text-gray-500">
                Bithoor Rd, Singhpur, Kanpur, Northern Rly Colony
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical3}
              alt="Dr. Porwal's Ayurveda"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Porwal's Ayurveda</h3>
              <p className="text-sm text-gray-500">
                Mainawati Marg, near Iskcon Temple, Kanpur
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical3}
              alt="Dr. Porwal's Ayurveda"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Porwal's Ayurveda</h3>
              <p className="text-sm text-gray-500">
                Mainawati Marg, near Iskcon Temple, Kanpur
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical3}
              alt="Dr. Porwal's Ayurveda"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Porwal's Ayurveda</h3>
              <p className="text-sm text-gray-500">
                Mainawati Marg, near Iskcon Temple, Kanpur
              </p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="min-w-70 sm:min-w-75 relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={medical3}
              alt="Dr. Porwal's Ayurveda"
              className="h-72 w-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
              <Lock size={14} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Porwal's Ayurveda</h3>
              <p className="text-sm text-gray-500">
                Mainawati Marg, near Iskcon Temple, Kanpur
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtySection;
