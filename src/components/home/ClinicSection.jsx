import ClinicsImg from "/src/assets/Clinics.png";
import { AiOutlineCheck } from "react-icons/ai";

export default function ClinicSection() {
  return (
    <section className="bg-pink-200 py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">

          <div className="text-center md:text-left">
            <p className="text-xs sm:text-sm tracking-widest text-gray-700 mb-3 sm:mb-4">
              FOR CLINICS
            </p>

            <h2 className="
              text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-snugmb-4 sm:mb-6
            ">
              Are you a clinic <br />
              interested in reaching <br />
              new patients?
            </h2>

            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              <li className="flex items-start md:items-center gap-3 text-gray-700">
                <span className="mt-1 md:mt-0 w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  <AiOutlineCheck />
                </span>
                <span className="text-sm sm:text-base">Reach new patients in your area</span>
              </li>
              <li className="flex items-start md:items-center gap-3 text-gray-700">
                <span className="mt-1 md:mt-0 w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  <AiOutlineCheck />
                </span>
                <span className="text-sm sm:text-base">Fill last-minute openings in your schedule</span>
              </li>
              <li className="flex items-start md:items-center gap-3 text-gray-700">
                <span className="mt-1 md:mt-0 w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  <AiOutlineCheck />
                </span>
                <span className="text-sm sm:text-base">Strengthen your online presence</span>
              </li>
            </ul>

            <button className=" bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition w-full sm:w-auto">
              List your clinic
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={ClinicsImg}
                alt="Clinic Doctor"
                className="
                  w-full
                  h-64
                  sm:h-80
                  md:h-full
                  object-cover
                "
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
