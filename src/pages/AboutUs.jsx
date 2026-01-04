import React from "react";

import aboutImage from "../assets/About.png";
import doctorIcon from "../assets/doctor.png";
import departmentIcon from "../assets/department.png";
import patientIcon from "../assets/patient.png";
import experienceIcon from "../assets/experience.png";

const stats = [
  { label: "Doctors", value: "50+", icon: doctorIcon },
  { label: "Departments", value: "20+", icon: departmentIcon },
  { label: "Patients", value: "10k+", icon: patientIcon },
  { label: "Experience", value: "15 Years", icon: experienceIcon },
];

export default function AboutUs() {
  return (
    <main className="bg-gray-50 overflow-x-hidden">
      
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold mb-4">
            About Our Clinic
          </h1>

          <p className="text-gray-600 mb-5 leading-relaxed text-sm sm:text-base">
            We are committed to providing high-quality healthcare services
            through experienced professionals and modern facilities.
            Our mission is to make healthcare accessible, reliable, and
            patient-centered.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            From booking appointments to expert consultations,
            we ensure a smooth and trusted healthcare experience for everyone.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative group">
          <img
            src={aboutImage}
            alt="Clinic"
            className="rounded-2xl shadow-md transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 rounded-2xl bg-black/20 group-hover:bg-black/30 transition"></div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-white py-12 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 text-center">
          
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-5 sm:p-6 shadow-sm 
                         flex flex-col items-center 
                         transition-all duration-300 
                         hover:shadow-lg hover:-translate-y-2 hover:bg-yellow-50"
            >
              
              {/* ICON */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-100 
                              flex items-center justify-center mb-3 sm:mb-4
                              transition group-hover:scale-110">
                <img
                  src={item.icon}
                  alt={item.label}
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                />
              </div>

              {/* VALUE */}
              <h3 className="text-2xl sm:text-3xl font-semibold mb-1 text-gray-800">
                {item.value}
              </h3>

              {/* LABEL */}
              <p className="text-gray-500 text-sm sm:text-base">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}
