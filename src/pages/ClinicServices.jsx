import { FiPlus } from "react-icons/fi";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { AiOutlineCheck } from "react-icons/ai";
import clinicImg from "../assets/Ellipse 1111.png";



const ClinicServices = () => {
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


  const cardiologyServices = [
    { id: 1, active: true },
    { id: 2, active: true },
    { id: 3, active: false },
    { id: 4, active: false },
  ];

const dates = [
  { day: "Sat", date: "01" },
  { day: "Sun", date: "02" },
  { day: "Mon", date: "03" },
  { day: "Tue", date: "04", active: true },
  { day: "Wed", date: "05" },
  { day: "Thu", date: "06" },
  { day: "Fri", date: "07" },
  { day: "Sat", date: "08" },
  { day: "Sun", date: "09" },
];


    
  return (
        <>
    
    <div className="max-w-full sm:max-w-3xl md:max-w-5xl lg:max-w-7xl mx-auto 
                px-4 sm:px-6 md:px-8 lg:px-6 py-6 sm:py-8 md:py-10">
        
      <div className="text-sm text-gray-400 mb-4">
      <ul className="flex flex-wrap gap-2 items-center">
    <li>
      <a
        href="/"
        className="hover:text-yellow-500 transition-colors duration-300">
        Home
      </a>
    </li>
    <li>
        <span className="mx-1">/</span>
    </li>
    <li>
      <a 
        href="/clinic" 
        className="hover:text-yellow-500 transition-colors duration-300">
        Clinic Detail
      </a>
    </li>
    <li>
        <span className="mx-1">/</span>
    </li>
    <li>
      <a href="/services" 
       className="hover:text-black transition-colors duration-300">
      Clinic Services
      </a>
    </li>
  </ul>
</div>
       {/* LEFT */}
     <h1 className="hover:text-2xl sm:text-3xl font-semibold mt-10 sm:mt-16">Clinic’s Services</h1>
        <p className="text-sm sm:text-base text-gray-500 mt-2 mb-8 sm:mb-10">
          Access a wide variety of healthcare specialties, across India.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {/* LEFT */}
         <div className="lg:col-span-2">


          {/* Tabs */}
          <div className="flex gap-6 border-b mb-8 text-sm">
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

          {activeService === "Cardiology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

    {[
      { id: "cardiology-1", price: 599 },
      { id: "cardiology-2", price: 599 },
      { id: "cardiology-3", price: 599 },
      { id: "cardiology-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Cardiology",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${
            isSelected(item.id)
              ? "bg-gray-50 border-gray-300"
              : "border-gray-200"
          }
          transition-all duration-300
          hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">
              Cardiology
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-lg sm:text-xl text-green-500" />
          ) : (
            <FiPlus
              className="text-lg sm:text-xl text-gray-600
                         transition hover:text-black hover:scale-110"
            />
          )}
        </div>

        <p className="mt-3 sm:mt-4 font-medium text-sm sm:text-base">
          ₹ {item.price}.00
        </p>
      </div>
    ))}

  </div>
)}


          {/* Service Cards */}
           {activeService === "Dentistry" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { id: "dentistry-1", price: 599 },
      { id: "dentistry-2", price: 599 },
      { id: "dentistry-3", price: 599 },
      { id: "dentistry-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Dentistry",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${isSelected(item.id) ? "bg-gray-50 border-gray-300" : "border-gray-200"}
          transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">Dentistry</h3>
            <p className="text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-xl text-green-500" />
          ) : (
            <FiPlus className="text-xl text-gray-600 hover:text-black hover:scale-110" />
          )}
        </div>

        <p className="mt-4 font-medium">₹ {item.price}.00</p>
      </div>
    ))}
  </div>
)}


              {activeService === "Dermatology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { id: "dermatology-1", price: 599 },
      { id: "dermatology-2", price: 599 },
      { id: "dermatology-3", price: 599 },
      { id: "dermatology-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Dermatology",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${isSelected(item.id) ? "bg-gray-50 border-gray-300" : "border-gray-200"}
          transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">Dermatology</h3>
            <p className="text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-xl text-green-500" />
          ) : (
            <FiPlus className="text-xl text-gray-600 hover:text-black hover:scale-110" />
          )}
        </div>

        <p className="mt-4 font-medium">₹ {item.price}.00</p>
      </div>
    ))}
  </div>
)}


  {activeService === "Neurology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { id: "neurology-1", price: 599 },
      { id: "neurology-2", price: 599 },
      { id: "neurology-3", price: 599 },
      { id: "neurology-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Neurology",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${isSelected(item.id) ? "bg-gray-50 border-gray-300" : "border-gray-200"}
          transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">Neurology</h3>
            <p className="text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-xl text-green-500" />
          ) : (
            <FiPlus className="text-xl text-gray-600 hover:text-black hover:scale-110" />
          )}
        </div>

        <p className="mt-4 font-medium">₹ {item.price}.00</p>
      </div>
    ))}
  </div>
)}


              {activeService === "Nutrition" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { id: "nutrition-1", price: 599 },
      { id: "nutrition-2", price: 599 },
      { id: "nutrition-3", price: 599 },
      { id: "nutrition-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Nutrition",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${isSelected(item.id) ? "bg-gray-50 border-gray-300" : "border-gray-200"}
          transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">Nutrition</h3>
            <p className="text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-xl text-green-500" />
          ) : (
            <FiPlus className="text-xl text-gray-600 hover:text-black hover:scale-110" />
          )}
        </div>

        <p className="mt-4 font-medium">₹ {item.price}.00</p>
      </div>
    ))}
  </div>
)}



{activeService === "Oncology" && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {[
      { id: "oncology-1", price: 599 },
      { id: "oncology-2", price: 599 },
      { id: "oncology-3", price: 599 },
      { id: "oncology-4", price: 599 },
    ].map((item) => (
      <div
        key={item.id}
        onClick={() =>
          handleToggleService({
            id: item.id,
            name: "Oncology",
            description:
              "Access a wide variety of healthcare specialties, across India.",
            price: item.price,
          })
        }
        className={`p-4 sm:p-5 rounded-xl border cursor-pointer
          ${isSelected(item.id) ? "bg-gray-50 border-gray-300" : "border-gray-200"}
          transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1`}
      >
        <div className="flex justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold text-base sm:text-lg">Oncology</h3>
            <p className="text-sm text-gray-500 mt-1">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          {isSelected(item.id) ? (
            <AiOutlineCheck className="text-xl text-green-500" />
          ) : (
            <FiPlus className="text-xl text-gray-600 hover:text-black hover:scale-110" />
          )}
        </div>

        <p className="mt-4 font-medium">₹ {item.price}.00</p>
      </div>
    ))}
  </div>
)}

          

<hr className="border-gray-700" />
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

          {/* Schedule */}
          <div className="mt-16">
  <h2 className="text-xl sm:text-2xl font-semibold">Select Schedule</h2>
  <p className="text-gray-500 mt-2 mb-8 text-sm sm:text-base">
    Access a wide variety of healthcare specialties, across India.
  </p>
  <hr className="border-gray-300 mb-6" />

  {/* Dates */}
  <h4 className="font-medium mb-4">Schedules Date</h4>
  <div className="flex flex-wrap gap-3 mb-10">
  {dates.map((d, index) => (
    <div
      key={index}
      className={`w-14 sm:w-16 h-18 sm:h-20 rounded-lg border 
        flex flex-col items-center justify-center cursor-pointer
        transition-all duration-300
        hover:bg-yellow-400 hover:text-white
        `}
    >
      <span className="text-xs sm:text-sm text-gray-500">{d.day}</span>
      <span className="font-semibold text-sm sm:text-base">{d.date}</span>
    </div>
  ))}
</div>


  {/* Time */}
  <h4 className="font-medium mb-4">Schedules Time</h4>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
  {Array.from({ length: 12 }).map((_, i) => (
    <button
      key={i}
      className={`py-2 sm:py-3 rounded-lg border text-sm sm:text-base
        transition-all duration-300
        hover:bg-yellow-400 hover:text-white hover:shadow-md
        `}
    >
      03:00 PM
    </button>
  ))}
</div>

</div>

        </div>

        {/* RIGHT */}
        <div className="border rounded-2xl p-6 h-fit">
          <h3 className="font-semibold mb-4">Selected Services</h3>

        <div className="mb-6">
  <div className="flex items-center gap-3">
    <img
      src={clinicImg}
      alt="Clinic"
      className="w-12 h-12 rounded-full object-cover border"
    />

    <div>
      <p className="font-medium">Model Homeo Clinic</p>
      <p className="text-sm text-gray-500">
        Bery Bithoor Road, Near Bithoor Road
      </p>
    </div>
  </div>
</div>


          <div className="space-y-4 mb-6">
            {selectedServices.map((service) => (
  <div key={service.id} className="flex justify-between">
    <div>
      <hr className="border-gray-500 mb-1" />
      <p className="font-medium">{service.name}</p>
      <p className="text-sm text-gray-500">
        {service.description}
      </p>
    </div>
    <p className="font-medium">₹ {service.price}</p>
  </div>
))}

          </div>
          <hr className="border-gray-500" />

          <div className="flex justify-between text-lg font-semibold mb-6">
            
            <span>Total</span>
            <span>₹ {totalPrice}</span>

          </div>

          <button className="w-full bg-gray-600 text-white py-3 rounded-lg">
            Add to cart
          </button>
        </div>
      </div>
      
    </div>
            
    </>
  );
  
}
export default ClinicServices;


