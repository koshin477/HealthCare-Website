import { useState } from "react";
import { FiPlus, FiChevronDown } from "react-icons/fi";
import clinicImg from "/src/assets/Ellipse 1111.png"; 

const ClinicService = () => {
  const [activeService, setActiveService] = useState("Cardiology");

  return (
            
    
    <div className="flex flex-wrap gap-4 sm:gap-6 border-b mb-6 sm:mb-8 text-sm sm:text-base">
        <div>
            <h1 className="hover:text-2xl sm:text-3xl font-semibold mt-10 sm:mt-16">Clinic’s Services</h1>
        <p className="text-sm sm:text-base text-gray-500 mt-2 mb-8 sm:mb-10">
          Access a wide variety of healthcare specialties, across India.</p>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
      
        <div className="lg:col-span-2">

          {/* Tabs */}
          <div className="flex flex-wrap gap-4 sm:gap-6 border-b mb-6 sm:mb-8 text-sm sm:text-base">
            <button
              onClick={() => setActiveService("Cardiology")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Cardiology"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Cardiology
            </button>

            <button
              onClick={() => setActiveService("Dentistry")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Dentistry"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Dentistry
            </button>

            <button
              onClick={() => setActiveService("Dermatology")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Dermatology"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Dermatology
            </button>

            <button
              onClick={() => setActiveService("Neurology")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Neurology"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Neurology
            </button>

            <button
              onClick={() => setActiveService("Nutrition")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Nutrition"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Nutrition
            </button>

            <button
              onClick={() => setActiveService("Oncology")}
              className={`pb-3 transition-all duration-300 ${
                activeService === "Oncology"
                  ? "border-b-2 border-black font-medium text-black"
                  : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
              }`}
            >
              Oncology
            </button>
          </div>

          {/* Cards Section */}

          {/* Cardiology */}
          {activeService === "Cardiology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

              {/* Card 1 */}
              <div className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg">Cardiology</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Access a wide variety of healthcare specialties, across India.
                    </p>
                  </div>
                  <FiPlus className="text-lg sm:text-xl text-gray-600" />
                </div>
                <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
              </div>

              {/* Card 2 */}
              <div className="p-4 sm:p-5 rounded-xl border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg">Cardiology</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Access a wide variety of healthcare specialties, across India.
                    </p>
                  </div>
                  <FiPlus className="text-lg sm:text-xl text-gray-600" />
                </div>
                <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
              </div>

              {/* Card 3 */}
              <div className="p-4 sm:p-5 rounded-xl border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg">Cardiology</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Access a wide variety of healthcare specialties, across India.
                    </p>
                  </div>
                  <FiPlus className="text-lg sm:text-xl text-gray-600 transition hover:text-black hover:scale-110" />
                </div>
                <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
              </div>

              {/* Card 4 */}
              <div className="p-4 sm:p-5 rounded-xl border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg">Cardiology</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Access a wide variety of healthcare specialties, across India.
                    </p>
                  </div>
                  <FiPlus className="text-lg sm:text-xl text-gray-600 transition hover:text-black hover:scale-110" />
                </div>
                <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
              </div>

            </div>
          )}

          {/* Dentistry */}
          {activeService === "Dentistry" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div
                      className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                                transition-all duration-300
                                hover:shadow-lg hover:-translate-y-1"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="font-semibold text-base sm:text-lg">
                            Dentistry
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Access a wide variety of healthcare specialties,
                            across India.
                          </p>
                        </div>
                        <FiPlus className="text-lg sm:text-xl text-gray-600" />
                      </div>
                      <p className="mt-4 font-medium text-sm sm:text-base">
                        ₹ 599.00
                      </p>
                    </div>

                    {/* Card 2 */}
                    <div
                      className="p-4 sm:p-5 rounded-xl border border-gray-200
                                transition-all duration-300
                                hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="font-semibold text-base sm:text-lg">
                            Dentistry
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Access a wide variety of healthcare specialties,
                            across India.
                          </p>
                        </div>
                        <FiPlus className="text-lg sm:text-xl text-gray-600" />
                      </div>
                      <p className="mt-4 font-medium text-sm sm:text-base">
                        ₹ 599.00
                      </p>
                    </div>

                    {/* Card 3 */}
                    <div
                      className="p-4 sm:p-5 rounded-xl border border-gray-200
                                transition-all duration-300
                                hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="font-semibold text-base sm:text-lg">
                            Dentistry
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Access a wide variety of healthcare specialties,
                            across India.
                          </p>
                        </div>
                        <FiPlus className="text-lg sm:text-xl text-gray-600 shrink-0" />
                      </div>
                      <p className="mt-4 font-medium text-sm sm:text-base">
                        ₹ 599.00
                      </p>
                    </div>

                    {/* Card 4 */}
                    <div
                      className="p-4 sm:p-5 rounded-xl border border-gray-200
                                transition-all duration-300
                                hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="font-semibold text-base sm:text-lg">
                            Dentistry
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Access a wide variety of healthcare specialties,
                            across India.
                          </p>
                        </div>
                        <FiPlus className="text-lg sm:text-xl text-gray-600 shrink-0" />
                      </div>
                      <p className="mt-4 font-medium text-sm sm:text-base">
                        ₹ 599.00
                      </p>
                    </div>
            </div>
          )}

          {/* Dermatology */}
          {activeService === "Dermatology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div
        className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                  transition-all duration-300
                  hover:shadow-xl hover:-translate-y-1"
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">
              Dermatology
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>
          <FiPlus className="text-lg sm:text-xl text-gray-600" />
        </div>
        <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
          ₹ 599.00
        </p>
      </div>

      {/* Card 2 */}
      <div
        className="p-4 sm:p-5 rounded-xl border border-gray-200
                  transition-all duration-300
                  hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">
              Dermatology
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>
          <FiPlus className="text-lg sm:text-xl text-gray-600" />
        </div>
        <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
          ₹ 599.00
        </p>
      </div>

      {/* Card 3 */}
      <div
        className="p-4 sm:p-5 rounded-xl border border-gray-200
                  transition-all duration-300
                  hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">
              Dermatology
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>
          <FiPlus className="text-lg sm:text-xl text-gray-600" />
        </div>
        <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
          ₹ 599.00
        </p>
      </div>

      {/* Card 4 */}
      <div
        className="p-4 sm:p-5 rounded-xl border border-gray-200
                  transition-all duration-300
                  hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">
              Dermatology
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>
          <FiPlus className="text-lg sm:text-xl text-gray-600" />
        </div>
        <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
          ₹ 599.00
        </p>
      </div>
            </div>
          )}

          {/* Neurology */}
          {activeService === "Neurology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Neurology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 2 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Neurology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 3 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Neurology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 4 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Neurology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>
            </div>
          )}

          {/* Nutrition */}
          {activeService === "Nutrition" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Nutrition</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 2 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Nutrition</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 3 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Nutrition</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 4 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Nutrition</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>
            </div>
          )}

          {/* Oncology */}
          {activeService === "Oncology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
               <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Oncology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 2 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Oncology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 3 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Oncology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>

    {/* Card 4 */}
    <div
      className="p-4 sm:p-5 rounded-xl border border-gray-200
                 transition-all duration-300
                 hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
    >
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg">Oncology</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Access a wide variety of healthcare specialties, across India.
          </p>
        </div>
        <FiPlus className="text-lg sm:text-xl text-gray-600" />
      </div>
      <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">₹ 599.00</p>
    </div>
            </div>
          )}

          {/* See All Button */}
          <button
            className="bg-black text-white w-full py-2 sm:py-3 rounded-lg mt-6
                       flex items-center justify-center gap-1 sm:gap-2
                       text-sm sm:text-base
                       transition-all duration-300
                       hover:bg-gray-900 hover:shadow-xl hover:-translate-y-1"
          >
            See All
            <FiChevronDown className="text-base sm:text-lg" />
          </button>
        </div>

        {/* RIGHT CARD */}
        <div
          className="border rounded-xl p-4 sm:p-6 h-fit
                     transition-all duration-300
                     hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50"
        >
          {/* Header: Clinic Image + Name */}
          <div className="flex items-center gap-3">
            <img
              src={clinicImg}
              alt="Clinic"
              className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover border"
            />
            <h3 className="font-semibold text-base sm:text-lg">Bhagirathi Clinic</h3>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
            Lorem ipsum dolor sit amet consectetur. Nulla lorem feugiat quis arcu diam fermentum varius suspendisse. Risus tincidunt massa sagittis duis tortor augue. Diam sed dignissim vitae nullam tristique habitasse a sit. Leo tristique sit dolor pharetra maecenas. Maecenas convallis hendrerit viverra duis ut mauris eu pellentesque fermentum. Euismod integer nulla in eget sit. Pretium gravida habitant non tincidunt magna nibh. Eu ipsum cras aenean aliquam justo velit sagittis. Vulputate feugiat ante viverra in est odio consectetur. Molestie sit faucibus vel orci varius et pharetra habitasse.
          </p>

          {/* Book Button */}
          <button className="bg-black text-white w-full py-2 sm:py-3 rounded-lg mt-4 sm:mt-6
                             transition-all duration-300
                             hover:bg-gray-900 hover:shadow-lg hover:-translate-y-0.5">
            Book now for consultancy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClinicService;
