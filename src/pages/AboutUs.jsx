import React from "react";

import aboutImage from "../assets/about.png";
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
    <>
     
      <main className="bg-gray-50">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div>
            <h1 className="text-4xl font-semibold mb-4">
              About Our Clinic
            </h1>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We are committed to providing high-quality healthcare services
              through experienced professionals and modern facilities.
              Our mission is to make healthcare accessible, reliable, and
              patient-centered.
            </p>

            <p className="text-gray-600 leading-relaxed">
              From booking appointments to expert consultations,
              we ensure a smooth and trusted healthcare experience for everyone.
            </p>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <img
              src={aboutImage}
              alt="Clinic"
              className="rounded-2xl shadow-md"
            />
            <div className="absolute inset-0 rounded-2xl bg-black/20"></div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="bg-white py-14">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 shadow-sm flex flex-col items-center hover:shadow-md transition"
              >
                {/* ICON */}
                <div className="w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center mb-4">
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="w-7 h-7 object-contain"
                  />
                </div>

                {/* VALUE */}
                <h3 className="text-3xl font-semibold mb-1">
                  {item.value}
                </h3>

                {/* LABEL */}
                <p className="text-gray-500">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

    </>
  );
}
