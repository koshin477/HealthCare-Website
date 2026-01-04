import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import doctor1 from "../assets/doctor1.png";
import doctor2 from "../assets/doctor2.png";
import doctor3 from "../assets/doctor3.png";
import doctor4 from "../assets/doctor4.png";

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
          {[
            {
              name: "Dr. Rajini Nigam",
              image: doctor1,
              title: "Neurosurgeon",
              rating: "680 Consults done",
            },
            {
              name: "Dr. Rajat Singh Bhalla",
              image: doctor2,
              title: "Psychiatrist",
              rating: "590 Consults done",
            },
            {
              name: "Dr. Rajat Singh Bhalla",
              image: doctor3,
              title: "Gynecologist",
              rating: "680 Consults done",
            },
            {
              name: "Dr. Mayank Agrwal",
              image: doctor4,
              title: "Neurologist",
              rating: "680 Consults done",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-md shrink-0"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-82 w-full object-cover"
              />

              {/* Info card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                <div className="flex items-center gap-2 text-sm mb-2">
                  <span className="text-green-400">★</span>
                  {item.rating}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
