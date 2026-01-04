import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import face1Img from "../assets/face1.png";
import face2Img from "../assets/face2.png";
import face3Img from "../assets/face3.png";

export default function TestimonialSection() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 400 : -400,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold">Happy Medical Users</h2>
            <p>Our customers speak for us.</p>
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

        {/* Cards wrapper (horizontal scroll only) */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide"
        >
          {[
            {
              name: "Carol S.",
              img: face1Img,
              description:
                "Medical is a great tool for people like me whose doctor retired. Being able to determine wait times for nearby clinics is very helpful and relieves anxiety.",
            },
            {
              name: "Zed D.",
              img: face2Img,
              description:
                "I absolutely LOVE Medical and appreciate how much waiting time it has saved me. Thank you.",
            },
            {
              name: "Camille S.",
              img: face3Img,
              description:
                "There is nothing worse than driving from clinic to clinic with two sick kids. Medimap is a life saver!",
            },
          ].map((user, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 w-90 rounded-xl shrink-0"
            >
              <div className="flex gap-4">

                {/* Image */}
                <img
                  src={user.img}
                  alt={user.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                {/* Content */}
                <div>
                  <h4 className="font-semibold text-lg">{user.name}</h4>

                  {/* Stars */}
                  <div className="flex text-yellow-400 mb-2">
                    ★ ★ ★ ★ ★
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm">
                    {user.description}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
