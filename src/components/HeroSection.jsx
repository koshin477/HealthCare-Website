import RectangleImg from "../assets/Rectangle.png";
import { FiChevronDown } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section className="bg-blue-50 py-16 relative">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-6xl font-bold mb-4">
            We Care About Your Health
          </h1>

          <p className="text-yellow-600 text-3xl mb-6">
            Health care solutions.
          </p>

          <p className="text-gray-600 mb-6">
            Lorem Ipsum is simply dummy text of the printing 
            and typesetting industry. Lorem Ipsum has been 
            the industry's standard dummy
          </p>

          {/* ---------------- DESKTOP FILTER CARD ---------------- */}
          <div className="hidden md:flex absolute left-1/2 top-[77%] -translate-x-1/2
            bg-white rounded-lg px-6 py-4 flex-row items-center shadow-lg z-20 gap-6 w-auto max-w-4xl"
          >
            {/* Filters */}
            <div className="grid grid-cols-3 gap-6 flex-1">
              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Treatment <FiChevronDown />
                </div>
                <p className="font-semibold text-base">Dental Care</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Location <FiChevronDown />
                </div>
                <p className="font-semibold text-base">Kanpur, U.P.</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Clinic Name <FiChevronDown />
                </div>
                <p className="font-semibold text-base">Shiva Clinic Center</p>
              </div>
            </div>

            {/* Button */}
            <button className="bg-black text-white px-6 py-2 rounded-md whitespace-nowrap">
              Search Now
            </button>
          </div>
        </div>

        {/* ---------------- RIGHT IMAGE ---------------- */}

        {/* Desktop Image */}
        <div className="hidden md:block relative">
          <img
            src={RectangleImg}
            alt="Clinic"
            className="w-300 h-150 object-cover border"
          />

       
        </div>

        {/* ---------------- MOBILE / TABLET ---------------- */}
        <div className="md:hidden flex flex-col gap-4 w-full">

          {/* Mobile Filter Card */}
          <div className="bg-white rounded-lg px-4 py-4 flex flex-col gap-4 shadow-lg w-full max-w-md mx-auto">
            <div className="grid grid-cols-1 gap-3">
              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Treatment <FiChevronDown />
                </div>
                <p className="font-semibold text-sm">Dental Care</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Location <FiChevronDown />
                </div>
                <p className="font-semibold text-sm">Kanpur, U.P.</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-yellow-600 font-semibold">
                  Clinic Name <FiChevronDown />
                </div>
                <p className="font-semibold text-sm">Shiva Clinic Center</p>
              </div>
            </div>

            <button className="bg-black text-white px-4 py-2 rounded-md w-full">
              Search Now
            </button>
          </div>

          {/* Mobile Image */}
          <div className="relative w-full flex justify-center">
            <img
              src={RectangleImg}
              alt="Clinic"
              className="w-full max-w-sm h-auto object-cover border"
            />

       
          </div>
        </div>

      </div>
    </section>
  );
}
