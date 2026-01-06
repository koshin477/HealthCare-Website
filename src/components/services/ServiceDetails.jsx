import React, { useState } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { FiPlus, FiChevronDown } from "react-icons/fi";
import clinicImg from "/src/assets/Ellipse 1111.png";

const ServiceDetails = () => {
  const [activeService, setActiveService] = useState("Cardiology");
  const [selectedServices, setSelectedServices] = useState([]);

  const handleToggleService = (service) => {
    const exists = selectedServices.find((s) => s.id === service.id);
    exists
      ? setSelectedServices(selectedServices.filter((s) => s.id !== service.id))
      : setSelectedServices([...selectedServices, service]);
  };

  const isSelected = (id) =>
    selectedServices.some((service) => service.id === id);

  const totalPrice = selectedServices.reduce(
    (sum, service) => sum + service.price,
    0
  );

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mt-16">Clinic’s Services</h1>
        <p className="text-gray-500 mt-2 mb-10">
          Access a wide variety of healthcare specialties, across India.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT */}
        <div className="lg:col-span-2">
<div className="flex flex-wrap gap-4 sm:gap-6 border-b mb-6 sm:mb-8 text-sm sm:text-base">
  <button
    onClick={() => setActiveService("Cardiology")}
    className={`pb-2 transition-all ${
      activeService === "Cardiology"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Cardiology
  </button>

  <button
    onClick={() => setActiveService("Dentistry")}
    className={`pb-2 transition-all ${
      activeService === "Dentistry"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Dentistry
  </button>

  <button
    onClick={() => setActiveService("Dermatology")}
    className={`pb-2 transition-all ${
      activeService === "Dermatology"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Dermatology
  </button>

  <button
    onClick={() => setActiveService("Neurology")}
    className={`pb-2 transition-all ${
      activeService === "Neurology"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Neurology
  </button>

  <button
    onClick={() => setActiveService("Nutrition")}
    className={`pb-2 transition-all ${
      activeService === "Nutrition"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Nutrition
  </button>

  <button
    onClick={() => setActiveService("Oncology")}
    className={`pb-2 transition-all ${
      activeService === "Oncology"
        ? "border-b-2 border-black font-medium text-black"
        : "text-gray-400 hover:text-black hover:border-b-2 hover:border-black"
    }`}
  >
    Oncology
  </button>
</div>


          {activeService === "Cardiology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "cardiology-1",
                    name: "Cardiology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                      className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("cardiology-1")
                      }`}

              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Cardiology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("cardiology-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "cardiology-2",
                    name: "Cardiology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                    className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("cardiology-2")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Cardiology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("cardiology-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "cardiology-3",
                    name: "Cardiology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
               className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("cardiology-3")
                      }`}
                       >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Cardiology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("cardiology-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "cardiology-4",
                    name: "Cardiology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
              className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("cardiology-4")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Cardiology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("cardiology-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}

{activeService === "Dentistry" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dentistry-1",
                    name: "Dentistry",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                  className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dentistry-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dentistry</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dentistry-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dentistry-2",
                    name: "Dentistry",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
               className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dentistry-2")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dentistry</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dentistry-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dentistry-3",
                    name: "Dentistry",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dentistry-3")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dentistry</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dentistry-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dentistry-4",
                    name: "Dentistry",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dentistry-4")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dentistry</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dentistry-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}

        {activeService === "Dermatology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dermatology-1",
                    name: "Dermatology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dermatology-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dermatology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dermatology-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dermatology-2",
                    name: "Dermatology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
              className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dermatology-2")
                      }`}>
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dermatology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dermatology-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dermatology-3",
                    name: "Dermatology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
               className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dermatology-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dermatology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dermatology-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "dermatology-4",
                    name: "Dermatology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                 className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("dermatology-")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Dermatology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("dermatology-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}


{activeService === "Neurology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "neurology-1",
                    name: "Neurology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                 className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("neurology-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Neurology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("neurology-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "neurology-2",
                    name: "Neurology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                 className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("neurology-2")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Neurology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("neurology-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "neurology-3",
                    name: "Neurology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                 className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("neurology-3")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Neurology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("neurology-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "neurology-4",
                    name: "Neurology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                 className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("neurology-4")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Neurology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("neurology-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}

{activeService === "Nutrition" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "nutrition-1",
                    name: "Nutrition",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("nutrition-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Nutrition</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("nutrition-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "nutrition-2",
                    name: "Nutrition",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("nutrition-2")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Nutrition</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("nutrition-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "nutrition-3",
                    name: "Nutrition",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("nutrition-3")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Nutrition</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("nutrition-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "nutrition-4",
                    name: "Nutrition",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("nutrition-4")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Nutrition</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("nutrition-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}

        {activeService === "Oncology" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "oncology-1",
                    name: "Oncology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("oncology-1")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Oncology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("oncology-1") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "oncology-2",
                    name: "Oncology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("oncology-2")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Oncology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("oncology-2") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "oncology-3",
                    name: "Oncology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("oncology-3")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Oncology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("oncology-3") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>

              {/* CARD 4 */}
              <div
                onClick={() =>
                  handleToggleService({
                    id: "oncology-4",
                    name: "Oncology",
                    description:
                      "Access a wide variety of healthcare specialties, across India.",
                    price: 599,
                  })
                }
                className={`p-4 sm:p-5 rounded-xl border bg-gray-50 border-gray-200 
                      transition-all duration-300 cursor-pointer 
                      hover:shadow-xl hover:-translate-y-1
                      hover:bg-yellow-50 hover:border-yellow-400
                      ${
                        isSelected("oncology-4")
                      }`}
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">Oncology</h3>
                    <p className="text-sm text-gray-500">
                      Access a wide variety of healthcare specialties.
                    </p>
                  </div>
                  {isSelected("oncology-4") ? (
                    <AiOutlineCheck className="text-green-500 text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </div>
                <p className="mt-4 font-medium">₹ 599</p>
              </div>
            </div>
          )}


          <button className="bg-black text-white w-full py-3 rounded-lg mt-6 flex items-center justify-center gap-2">
            See All <FiChevronDown />
          </button>
        </div>

        {/* RIGHT */}
        <div className="border rounded-2xl p-6 h-fit">
          <h3 className="font-semibold mb-4">Selected Services</h3>

          <div className="flex items-center gap-3 mb-6">
            <img
              src={clinicImg}
              alt="Clinic"
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-medium">Model Homeo Clinic</p>
              <p className="text-sm text-gray-500">
                Bery Bithoor Road, Near Bithoor Road
              </p>
            </div>
          </div>

          {selectedServices.map((service) => (
            <div key={service.id} className="flex justify-between mb-3">
              <div>
                <p className="font-medium">{service.name}</p>
                <p className="text-sm text-gray-500">
                  {service.description}
                </p>
              </div>
              <p>₹ {service.price}</p>
            </div>
          ))}

          <hr />

          <div className="flex justify-between font-semibold my-4">
            <span>Total</span>
            <span>₹ {totalPrice}</span>
          </div>

          <button className="w-full bg-gray-600 text-white py-3 rounded-lg">
            Add to cart
          </button>
        </div>
      </div>
    </>
  );
};

export default ServiceDetails;
