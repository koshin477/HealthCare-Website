import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import face1Img from "/src/assets/face1.png";
import face2Img from "/src/assets/face2.png";
import face3Img from "/src/assets/face3.png";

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

        {/* Cards wrapper */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide"
        >
          {/* Card 1 */}
          <div className="bg-blue-50 p-6 w-90 rounded-xl shrink-0">
            <div className="flex gap-4">
              <img src={face1Img} alt="Carol S." className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-semibold text-lg">Carol S.</h4>
                <div className="flex text-yellow-400 mb-2">
                  <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} />
                </div>
                <p className="text-gray-600 text-sm">
                  Medical is a great tool for people like me whose doctor retired. Being able to determine wait times for nearby clinics is very helpful and relieves anxiety.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-blue-50 p-6 w-90 rounded-xl shrink-0">
            <div className="flex gap-4">
              <img src={face2Img} alt="Zed D." className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-semibold text-lg">Zed D.</h4>
                <div className="flex text-yellow-400 mb-2">
                  <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} />
                </div>
                <p className="text-gray-600 text-sm">
                  I absolutely LOVE Medical and appreciate how much waiting time it has saved me. Thank you.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-blue-50 p-6 w-90 rounded-xl shrink-0">
            <div className="flex gap-4">
              <img src={face3Img} alt="Camille S." className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-semibold text-lg">Camille S.</h4>
                <div className="flex text-yellow-400 mb-2">
                  <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} />
                </div>
                <p className="text-gray-600 text-sm">
                  There is nothing worse than driving from clinic to clinic with two sick kids. Medimap is a life saver!
                </p>
              </div>
            </div>
          </div>

              {/* Card 4 */}
          <div className="bg-blue-50 p-6 w-90 rounded-xl shrink-0">
            <div className="flex gap-4">
              <img src={face3Img} alt="Camille S." className="w-14 h-14 rounded-full object-cover" />
              <div>
                <h4 className="font-semibold text-lg">Camille S.</h4>
                <div className="flex text-yellow-400 mb-2">
                  <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} /> <Star size={16} />
                </div>
                <p className="text-gray-600 text-sm">
                  There is nothing worse than driving from clinic to clinic with two sick kids. Medimap is a life saver!
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
