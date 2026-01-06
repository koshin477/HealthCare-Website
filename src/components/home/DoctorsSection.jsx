import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AiFillStar } from "react-icons/ai";

import doctor1 from "/src/assets/doctor1.png";
import doctor2 from "/src/assets/doctor2.png";
import doctor3 from "/src/assets/doctor3.png";
import doctor4 from "/src/assets/doctor4.png";

export default function DoctorsSection() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 350 : -350,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-sm tracking-widest text-gray-500 mb-2">
              OUR TEAM
            </h1>
            <h2 className="text-3xl font-bold">
              Our Doctor
            </h2>
          </div>

          {/* Arrows */}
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

        {/* Cards */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide"
        >
          {/* Doctor 1 */}
          <div className="relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={doctor1}
              alt="Neurosurgeon"
              className="h-82 w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Rajini Nigam</h3>
              <p className="text-sm text-gray-500">Neurosurgeon</p>
            <div className="flex items-center gap-1 text-sm mb-2 text-green-400">
                <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar />
                <span className="text-gray-700 ml-2">680 Consults done</span>
              </div>
            </div>
          </div>

          {/* Doctor 2 */}
          <div className="relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={doctor2}
              alt="Psychiatrist"
              className="h-82 w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Rajat Singh Bhalla</h3>
              <p className="text-sm text-gray-500">Psychiatrist</p>
          <div className="flex items-center gap-1 text-sm mb-2 text-green-400">
                <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar />
                <span className="text-gray-700 ml-2">680 Consults done</span>
              </div>
            </div>
          </div>

          {/* Doctor 3 */}
          <div className="relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={doctor3}
              alt="Gynecologist"
              className="h-82 w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Rajat Singh Bhalla</h3>
              <p className="text-sm text-gray-500">Gynecologist</p>
             <div className="flex items-center gap-1 text-sm mb-2 text-green-400">
                <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar />
                <span className="text-gray-700 ml-2">680 Consults done</span>
              </div>
            </div>
          </div>

          {/* Doctor 4 */}
          <div className="relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={doctor4}
              alt="Neurologist"
              className="h-82 w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Mayank Agrwal</h3>
              <p className="text-sm text-gray-500">Neurologist</p>
             <div className="flex items-center gap-1 text-sm mb-2 text-green-400">
                <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar />
                <span className="text-gray-700 ml-2">680 Consults done</span>
              </div>
            </div>
          </div>

           {/* Doctor 5 */}
           <div className="relative rounded-2xl overflow-hidden shadow-md shrink-0">
            <img
              src={doctor4}
              alt="Neurologist"
              className="h-82 w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
              <h3 className="font-semibold text-gray-900 mb-1">Dr. Mayank Agrwal</h3>
              <p className="text-sm text-gray-500">Neurologist</p>
              <div className="flex items-center gap-1 text-sm mb-2 text-green-400">
                <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar /> <AiFillStar />
                <span className="text-gray-700 ml-2">680 Consults done</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
