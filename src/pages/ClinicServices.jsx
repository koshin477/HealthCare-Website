import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import clinicImg from "../assets/Ellipse 1111.png";


const services = [
  { id: 1, title: "Cardiology", price: 599, active: true },
  { id: 2, title: "Cardiology", price: 599, active: true },
  { id: 3, title: "Cardiology", price: 599, active: false },
  { id: 4, title: "Cardiology", price: 599, active: false },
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

export default function ClinicServices() {
    
  return (
        <>
        <Navbar/>
    <div className="max-w-7xl mx-auto px-6 py-10">
        
      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-6">
        Home / Clinic detail / Clinic Services
      </p>

      {/* Header */}
      <h1 className="text-3xl font-semibold">Clinic’s Services</h1>
      <p className="text-gray-500 mt-2 mb-10">
        Access a wide variety of healthcare specialties, across India.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="flex gap-6 border-b mb-8 text-sm">
            {[
              "cardiology",
              "Dentistry",
              "Dermatology",
              "Neurology",
              "Nutrition",
              "Oncology",
            ].map((tab, index) => (
              <button
                key={index}
                className={`pb-3 capitalize ${
                  index === 0
                    ? "border-b-2 border-black font-medium"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-xl border ${
                  item.active
                    ? "border-yellow-400 bg-yellow-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Access a wide variety of healthcare specialties, across
                      India.
                    </p>
                  </div>
                  <span className="text-lg">
                    {item.active ? "✓" : "+"}
                  </span>
                </div>
                <p className="mt-4 font-medium">₹ {item.price}.00</p>
              </div>
            ))}
          </div>

<hr className="border-gray-700" />
          <button className="mt-6 border px-6 py-2 rounded-md text-sm">
            See All
          </button>

          {/* Schedule */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold">Select Schedule</h2>
            <p className="text-gray-500 mt-2 mb-8">
              Access a wide variety of healthcare specialties, across India.
            </p>
            <hr className="border-gray-500" />

            {/* Dates */}
            <h4 className="font-medium mb-4">Schedules Date</h4>
            <div className="flex flex-wrap gap-3 mb-10">
              {dates.map((d, index) => (
                <div
                  key={index}
                  className={`w-16 h-20 rounded-lg border flex flex-col items-center justify-center ${
                    d.active
                      ? "border-yellow-400 bg-yellow-50"
                      : "border-gray-200"
                  }`}
                >
                  <span className="text-sm text-gray-500">{d.day}</span>
                  <span className="font-semibold">{d.date}</span>
                </div>
              ))}
            </div>

            {/* Time */}
            <h4 className="font-medium mb-4">Schedules Time</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <button
                  key={i}
                  className={`py-3 rounded-lg border ${
                    i === 3
                      ? "border-yellow-400 bg-yellow-50"
                      : "border-gray-200"
                  }`}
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
            {[1, 2].map((i) => (
              <div key={i} className="flex justify-between">
                <div>
                    <hr className="border-gray-500" />
                  <p className="font-medium">Cardiology</p>
                  <p className="text-sm text-gray-500">
                    Access a wide variety of healthcare specialties, across
                    India.
                  </p>
                </div>
                <p className="font-medium">599.00</p>
              </div>
            ))}
          </div>
          <hr className="border-gray-500" />

          <div className="flex justify-between text-lg font-semibold mb-6">
            
            <span>Total</span>
            <span>1,198.00</span>
          </div>

          <button className="w-full bg-gray-600 text-white py-3 rounded-lg">
            Add to cart
          </button>
        </div>
      </div>
      
    </div>
            <Footer/>
    </>
  );
}
