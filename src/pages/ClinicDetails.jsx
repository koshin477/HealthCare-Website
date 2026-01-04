import { useState } from "react";
import ImageGallery from "../components/ImageGallery";
import WorkingHours from "../components/WorkingHours";
import { FiPlus } from "react-icons/fi";
import { FiChevronDown } from "react-icons/fi";
import { AiOutlineCheck } from "react-icons/ai";
import clinicImg from "../assets/Ellipse 1111.png";

const ClinicDetails = () => {
  const [activeService, setActiveService] = useState("Cardiology");

  const cardiologyServices = [
    { id: 1, active: true },
    { id: 2, active: true },
    { id: 3, active: false },
    { id: 4, active: false },
  ];

  return (
    <>
    
      <main className="max-w-7xl mx-auto px-6 py-8">

              {/* Breadcrumb */}
          <div className="text-sm text-gray-400 mb-4">
            <ul className="flex flex-wrap gap-2 items-center">
              <li>
                <a
                  href="/"
                  className="hover:text-yellow-500 transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <span className="mx-1">/</span>
              </li>
              <li>
                <a
                  href="/clinic"
                  className="hover:text-black transition-colors duration-300"
                >
                  Clinic Detail
                </a>
              </li>
            </ul>
          </div>

{/* Status */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
            
              <span
                className="bg-black text-white
                px-3 py-1.5 sm:px-4 sm:py-2
                rounded-lg text-xs sm:text-sm
                transition-all duration-300
                hover:bg-gray-800 hover:shadow-md hover:-translate-y-0.5"
              >
                Open Now
              </span>

              <span
                className="text-gray-500
                text-xs sm:text-sm
                transition-all duration-300
                hover:text-gray-800 hover:underline"
              >
                07 AM – 09 PM
              </span>

          </div>

        {/* Title */}
                  <h1 className="text-2xl sm:text-3xl font-bold mt-2">
            Model Homeo Clinic
          </h1>

          <p className="text-sm sm:text-base text-gray-500">
            Bery Bithoor Road, Near Kalyanpur, Kanpur
          </p>

          <ImageGallery />

          {/* About & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
            
            {/* LEFT CONTENT */}
            <div className="lg:col-span-2">
              <h2 className="text-lg sm:text-xl font-semibold mb-3">
                About the clinic
              </h2>

              <p
                className="text-sm sm:text-base text-gray-600 leading-relaxed
                          transition-all duration-300 hover:text-gray-800"
              >
                Lorem ipsum dolor sit amet consectetur. Nulla lorem feugiat quis arcu
                diam fermentum varius suspendisse. Risus tincidunt massa sagittis duis
                tortor augue. Diam sed dignissim vitae nullam tristique habitasse a sit.
                Leo tristique sit dolor pharetra maecenas. Maecenas convallis hendrerit
                viverra duis ut mauris eu pellentesque fermentum. Euismod integer nulla
                in eget sit. Pretium gravida habitant non tincidunt magna nibh. Eu ipsum
                cras aenean aliquam justo velit sagittis. Vulputate feugiat ante viverra
                in est odio consectetur. Molestie sit faucibus vel orci varius et
                pharetra habitasse.
              </p>

              <div className="mt-6">
                <WorkingHours />
              </div>
            </div>

            {/* RIGHT MAP */}
            <div
              className="rounded-xl border p-4
                        transition-all duration-300
                        hover:shadow-lg hover:-translate-y-1"
            >
              <h2 className="font-semibold mb-3 text-base sm:text-lg">
                Address
              </h2>

              <iframe
                title="map"
                className="w-full h-56 sm:h-64 rounded-xl"
                src="https://www.google.com/maps?q=Delhi&output=embed"
              ></iframe>

              <p
                className="text-sm text-gray-500 mt-3
                          transition hover:text-gray-700"
              >
                Bery Bithoor Road, Near Kalyanpur, Kanpur
              </p>
            </div>

          </div>


        {/* Clinic Services */}
        <h1 className="hover:text-2xl sm:text-3xl font-semibold mt-10 sm:mt-16">Clinic’s Services</h1>
        <p className="text-sm sm:text-base text-gray-500 mt-2 mb-8 sm:mb-10">
          Access a wide variety of healthcare specialties, across India.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {/* LEFT */}
         <div className="lg:col-span-2">


        {/* Tabs */}
                      <div className="flex flex-wrap gap-4 sm:gap-6 border-b mb-6 sm:mb-8 text-sm sm:text-base">
            {[
              "Cardiology",
              "Dentistry",
              "Dermatology",
              "Neurology",
              "Nutrition",
              "Oncology",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveService(tab)}
                className={`pb-3 transition-all duration-300
                  ${
                    activeService === tab
                      ? "border-b-2 border-black font-medium text-black"
                      : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>


                      {/* 🔥 Cardiology 4 Cards */}
          {activeService === "Cardiology" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                {/* Card 1 - Active */}
                <div
                  className="p-4 sm:p-5 rounded-xl border border-gray-200 bg-gray-50
                            transition-all duration-300
                            hover:shadow-xl hover:-translate-y-1"
                >
                <div className="flex justify-between items-start gap-3">
                    <div>
                      <h3 className="font-semibold text-base sm:text-lg">
                        Cardiology
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Access a wide variety of healthcare specialties,
                        across India.
                      </p>
                    </div>
                    <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
                        Cardiology
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Access a wide variety of healthcare specialties,
                        across India.
                      </p>
                    </div>
                    <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
                        Cardiology
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Access a wide variety of healthcare specialties,
                        across India.
                      </p>
                    </div>
                    <FiPlus className="text-lg sm:text-xl text-gray-600
                                      transition hover:text-black hover:scale-110" />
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
                        Cardiology
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Access a wide variety of healthcare specialties,
                        across India.
                      </p>
                    </div>
                    <FiPlus className="text-lg sm:text-xl text-gray-600
                                      transition hover:text-black hover:scale-110" />
                  </div>

                  <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
                    ₹ 599.00
                  </p>
                </div>

              </div>
            )}

            {/* 🔥 Dentistry 4 Cards */}
                {activeService === "Dentistry" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

                    {/* Card 1 - Active */}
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
                        <AiOutlineCheck className="text-lg sm:text-xl text-green-500 shrink-0" />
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
                        <AiOutlineCheck className="text-lg sm:text-xl text-green-500 shrink-0" />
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



                {activeService === "Dermatology" && (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

      {/* Card 1 - Active */}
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
          <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
          <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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

{/* 🔥 Neurology 4 Cards */}
{activeService === "Neurology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

    {/* Card 1 - Active */}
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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


{/* 🔥 Nutrition 4 Cards */}
              {activeService === "Nutrition" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

    {/* Card 1 - Active */}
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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


              
{/* 🔥 Oncology 4 Cards */}
             {/* 🔥 Oncology 4 Cards */}
{activeService === "Oncology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

    {/* Card 1 - Active */}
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
        <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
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
          <div className="border rounded-xl p-4 sm:p-6 h-fit
                transition-all duration-300
                hover:shadow-xl hover:-translate-y-1 hover:bg-gray-50">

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
  <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4 leading-relaxed">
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
        
      </main>

    </>
  );
};

export default ClinicDetails;




