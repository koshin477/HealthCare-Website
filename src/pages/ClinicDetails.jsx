import { useState } from "react";
import Navbar from "../components/Navbar";
import ImageGallery from "../components/ImageGallery";
import WorkingHours from "../components/WorkingHours";
import Footer from "../components/Footer";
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
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-400">Home / Clinic detail</p>

        {/* Status */}
        <div className="flex items-center gap-3 mt-3">
          <span className="bg-black text-white px-4 py-2 rounded-lg text-sm">
            Open Now
          </span>
          <span className="text-sm text-gray-600">07 AM - 09 PM</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mt-2">Model Homeo Clinic</h1>
        <p className="text-sm text-gray-500">
          Bery Bithoor Road, Near Kalyanpur, Kanpur
        </p>

        <ImageGallery />

        {/* About & Map */}
        <div className="grid grid-cols-3 gap-10 mt-10">
          <div className="col-span-2">
            <h2 className="text-xl font-semibold mb-3">About the clinic</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Nulla lorem feugiat quis arcu diam fermentum varius suspendisse. Risus tincidunt massa sagittis duis tortor augue. Diam sed dignissim vitae nullam tristique habitasse a sit. Leo tristique sit dolor pharetra maecenas. Maecenas convallis hendrerit viverra duis ut mauris eu pellentesque fermentum.
Euismod integer nulla in eget sit. Pretium gravida habitant non tincidunt magna nibh. Eu ipsum cras aenean aliquam justo velit sagittis. Vulputate feugiat ante viverra in est odio consectetur. Molestie sit faucibus vel orci varius et pharetra habitasse.
            </p>

            <WorkingHours />
          </div>

          <div>
            <h2 className="font-semibold mb-3">Address</h2>
            <iframe
              title="map"
              className="w-full h-64 rounded-xl"
              src="https://www.google.com/maps?q=Delhi&output=embed"
            ></iframe>
            <p className="text-sm text-gray-500 mt-2">
              Bery Bithoor Road, Near Kalyanpur, Kanpur
            </p>
          </div>
        </div>

        {/* Clinic Services */}
        <h1 className="text-3xl font-semibold mt-16">Clinic’s Services</h1>
        <p className="text-gray-500 mt-2 mb-10">
          Access a wide variety of healthcare specialties, across India.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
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
                  className={`pb-3 ${
                    activeService === tab
                      ? "border-b-2 border-black font-medium"
                      : "text-gray-400"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* 🔥 Cardiology 4 Cards */}
            {activeService === "Cardiology" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cardiologyServices.map((item) => (
                  <div
                    key={item.id}
                    className={`p-5 rounded-xl border ${
                      item.active
                        ? "border-gray-200 bg-gray-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">Cardiology</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          Access a wide variety of healthcare specialties,
                          across India.
                        </p>
                      </div>
                      <span className="text-xl">
                        {item.active ? "✓" : "+"}
                      </span>
                    </div>
                    <p className="mt-4 font-medium">₹ 599.00</p>
                  </div>
                ))}
              </div>
            )}

            {/* See All Button */}
            <button className="bg-black text-white w-full py-3 rounded-lg mt-6">
              See All ▼
            </button>
          </div>

          {/* RIGHT CARD */}
          <div className="border rounded-xl p-6 h-fit">
            <div className="flex items-center gap-3">
                <img
                    src={clinicImg}
                    alt="Clinic"
                    className="w-12 h-12 rounded-full object-cover border"
                  />
              <h3 className="font-semibold text-lg">Bhagirathi Clinic</h3>
            </div>

            <p className="text-sm text-gray-500 mt-3">
            Lorem ipsum dolor sit amet consectetur. Nulla lorem feugiat quis arcu diam fermentum varius suspendisse. Risus tincidunt massa sagittis duis tortor augue. Diam sed dignissim vitae nullam tristique habitasse a sit. Leo tristique sit dolor pharetra maecenas. Maecenas convallis hendrerit viverra duis ut mauris eu pellentesque fermentum.
Euismod integer nulla in eget sit. Pretium gravida habitant non tincidunt magna nibh. Eu ipsum cras aenean aliquam justo velit sagittis. Vulputate feugiat ante viverra in est odio consectetur. Molestie sit faucibus vel orci varius et pharetra habitasse.
            </p>

            <button className="bg-black text-white w-full py-3 rounded-lg mt-6">
              Book now for consultancy
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ClinicDetails;
