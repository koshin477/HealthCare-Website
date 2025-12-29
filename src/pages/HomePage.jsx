import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search, List, Handshake, Building2, Users, CalendarDays, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import wpImg from "../assets/wp.png";
import RectangleImg from "../assets/Rectangle.png";
import face1Img from "../assets/face1.png";
import face2Img from "../assets/face2.png";
import face3Img from "../assets/face3.png";
import cbcLogo from "../assets/cbc.png";
import ctvLogo from "../assets/ctv.png";
import globalLogo from "../assets/global.png";
import cityNewsLogo from "../assets/citynews.png";
import ClinicsImg from "../assets/Clinics.png"
import medical1 from "../assets/medical1.png";
import medical2 from "../assets/medical2.png";
import medical3 from "../assets/medical3.png";
import doctor1 from "../assets/doctor1.png";
import doctor2 from "../assets/doctor2.png";
import doctor3 from "../assets/doctor3.png";
import doctor4 from "../assets/doctor4.png";
import { FaWhatsapp } from "react-icons/fa";


export default function HomePage() {
  return (
    
    <main className="font-sans text-gray-800">
      <Navbar/>

      {/* HERO / SEARCH SECTION */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-6xl font-bold mb-4">We Care About Your Health</h1>
             <p className="text-yellow-600 text-3xl  mb-6">
              Health care solutions.
            </p>
            <p className="text-gray-600 mb-6">
              Lorem Ipsum is simply dummy text of the printing 
and typesetting industry. Lorem Ipsum has been 
the industry's standard dummy 
            </p>


  {/* Main wrapper */}
 <div className="absolute left-100  top-2/2 -translate-y-2/2">
 
      {/* Left yellow filter bar */}
      <div className="relative flex items-center bg-white rounded-lg px-6 py-4 flex-1">

      
      {/* Filters */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* Treatment */}
          <div>
          <div className="flex items-center gap-1 text-yellow-600 font-semibold">
            Treatment
            <span>▼</span>
          </div>
          <p className="text-black-600 font-semibold">Dental Care</p>
         </div>

        {/* Location */}
          <div>
          <div className="flex items-center gap-1  text-yellow-600 font-semibold">
            Location
            <span>▼</span>
          </div>
          <p className="text-sm font-semibold">Kanpur, U.P.</p>
         </div>

        {/* Clinic Name */}
          <div>
          <div className="flex items-center gap-1  text-yellow-600 font-semibold">
            Clinic Name
            <span>▼</span>
          </div>
          <p className="text-sm font-semibold">Shiva Clinic Center</p>
          </div>
      </div>

      {/* Search button */}
      <button className="ml-6 bg-black text-white px-6 py-2 rounded-md hover:bg-black-700 whitespace-nowrap">
        Search Now
      </button>

      {/* Right WP Image */}
      <div className=" absolute left-10  top-2/2 -translate-y-2/2">
      <div className="flex items-center gap-2">
      <FaWhatsapp className="text-green-500 text-3xl" />
      <span>Chat with us</span>
    </div>
    </div>

  </div>
 </div>
 
<div className="absolute left-100  top-2/2 -translate-y-2/2">
 
      {/* Left yellow filter bar */}
      <div className="relative flex items-center bg-white rounded-lg px-6 py-4 flex-1">

      
      {/* Filters */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* Treatment */}
          <div>
          <div className="flex items-center gap-1 text-yellow-600 font-semibold">
            Treatment
            <span>▼</span>
          </div>
          <p className="text-black-600 font-semibold">Dental Care</p>
         </div>

        {/* Location */}
          <div>
          <div className="flex items-center gap-1  text-yellow-600 font-semibold">
            Location
            <span>▼</span>
          </div>
          <p className="text-sm font-semibold">Kanpur, U.P.</p>
         </div>

        {/* Clinic Name */}
          <div>
          <div className="flex items-center gap-1  text-yellow-600 font-semibold">
            Clinic Name
            <span>▼</span>
          </div>
          <p className="text-sm font-semibold">Shiva Clinic Center</p>
          </div>
      </div>

      {/* Search button */}
      <button className="ml-6 bg-black text-white px-6 py-2 rounded-md hover:bg-black-700 whitespace-nowrap mb-2 flex-4">
        Search Now
      </button>

       {/* Right WP Image */}
    
      <div className=" ml-6 flex items-center gap-1">
      <FaWhatsapp className="text-green-500 text-3xl" />
      <span>Chat with us</span>
      </div>
    
  </div>
</div>
</div>

          <div className="hidden md:block">
            <div className="h-0 bg-blue-200" />
              <div className="flex items-center gap-3">
              <img
              src={RectangleImg}
              alt="Clinic"
              className="w-300 h-150 full object-cover border"
              />
              </div>
          </div>
        </div>
      
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-light-blue-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Find care by specialty
            </h2>
            <p className="text-gray-500">
              Access a wide variety of healthcare specialties, across India.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full border flex items-center justify-center">
              <ArrowLeft size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card */}
          {[

           {
             title: "Model Homeo Clinic",
             image: medical1,
             location:"Bithoor Rd, Singhpur, Kanpur, Northern Rly Colony",
            },

            {
              title: "Bhagirati Clinic",
              image: medical2,
              location: "Bithoor Rd, Singhpur, Kanpur, Northern Rly Colony",
           
            },
            {
              title: "Dr. Porwal's Ayurveda",
              image: medical3,
              location: "Mainawati Marg, near Iskcon Temple, Kanpur",

            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-md"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-72 w-full object-cover"
              />

              {/* Lock icon */}
              <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
                <Lock size={14} />
              </div>

              {/* Info card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 text-sm mb-1">
                  <span className="text-gray-500">4.8</span>
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-gray-500">(534)</span>
                </div>

                <p className="text-sm text-gray-500">
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/*how it works*/}
      <section className="bg-[#F3FAFF] py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
          How it works
        </p>

        <h2 className="text-4xl font-bold text-gray-900 max-w-2xl mb-16">
          Three Easy Steps to Book Doctor's Appointment Online
        </h2>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div>
            <Search size={36} className="text-gray-600 mb-6" />

            <h3 className="font-semibold text-gray-900 mb-2">
              1. Search For Care
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Enter your location and search for in-person or virtual care
              appointments.
            </p>
          </div>

          {/* Step 2 */}
          <div>
            <List size={36} className="text-gray-600 mb-6" />

            <h3 className="font-semibold text-gray-900 mb-2">
              2. Compare Providers
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              See a list and map of providers in your area. Compare their
              services and availability to find the best option for you.
            </p>
          </div>

          {/* Step 3 */}
          <div>
            <Handshake size={36} className="text-gray-600 mb-6" />

            <h3 className="font-semibold text-gray-900 mb-2">
              3. Book an Appointment
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Once you’ve selected a provider you can immediately make a
              booking. Access the care you need in minutes.
            </p>
          </div>
        </div>
      </div>
    </section>

    
      {/* STATS */}

<section className="relative bg-white py-24 overflow-hidden">
      {/* Background soft circles */}
      <div className="absolute -left-32 top-32 w-96 h-96 bg-blue-50 rounded-full" />
      <div className="absolute -right-40 top-0 w-125 h-125 bg-blue-50 rounded-full" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 max-w-md mb-16">
          India's leading healthcare <br />
          search & booking service
        </h2>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {/* Stat 1 */}
          <div className="flex items-start gap-4">
            <Building2 className="text-emerald-500" size={36} />
            <div>
              <p className="text-3xl font-bold text-emerald-500">4,200</p>
              <p className="text-sm text-gray-500">
                Clinics Across the Country
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-start gap-4">
            <Users className="text-orange-400" size={36} />
            <div>
              <p className="text-3xl font-bold text-orange-400">12M</p>
              <p className="text-sm text-gray-500">
                Canadians have used Health care
              </p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-start gap-4">
            <CalendarDays className="text-blue-500" size={36} />
            <div>
              <p className="text-3xl font-bold text-blue-500">6,887</p>
              <p className="text-sm text-gray-500">
                Days saved waiting at clinics
              </p>
            </div>
          </div>
        </div>

        {/* Featured On */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-8">
            Proudly featured on
          </p>

       <div className="flex flex-wrap items-center gap-14 opacity-70">
  <img src={cbcLogo} alt="CBC" className="h-8 object-contain" />
  <img src={ctvLogo} alt="CTV" className="h-8 object-contain" />
  <img src={globalLogo} alt="Global News" className="h-8 object-contain" />
  <img src={cityNewsLogo} alt="CityNews" className="h-8 object-contain" />
</div>

        </div>
      </div>
    </section>


      {/*for clinic*/
      <section className="bg-light bg-pink-200 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <p className="text-sm tracking-widest text-gray-700 mb-4">
              FOR CLINICS
            </p>

            <h2 className="text-4xl font-bold text-gray-900 leading-snug mb-6">
              Are you a clinic <br />
              interested in reaching <br />
              new patients?
            </h2>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-700">
                <span className="w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  ✓
                </span>
                Reach new patients in your area
              </li>

              <li className="flex items-center gap-3 text-gray-700">
                <span className="w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  ✓
                </span>
                Fill last-minute openings in your schedule
              </li>

              <li className="flex items-center gap-3 text-gray-700">
                <span className="w-5 h-5 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
                  ✓
                </span>
                Strengthen your online presence
              </li>
            </ul>

            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition">
              List your clinic
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="overflow-hidden rounded-4xl">
              <img
                src={ClinicsImg}
                alt="Clinic Doctor"
                className="w-full{2000px} h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>}

      {/* TESTIMONIALS */}
      <section className="py-20">
  <div className="max-w-6xl mx-auto px-4">

    {/* Top header */}
    <div className="flex items-center justify-between mb-10">
      <div>
      <h2 className="text-3xl font-bold">
        Happy Medical Users
      </h2>
      <p>Our customers speak for us.</p>
</div>
      {/* Arrows */}
    <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full border flex items-center justify-center">
              <ArrowLeft size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
              <ArrowRight size={18} />
            </button>
          </div>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-8">

      {[
        { name: "Carol S.", img: face1Img, description: "Medical is a great tool for people like me whose doctor retired. Being able to determine wait times for nearby clinics is very helpful and relieves anxiety." },
        { name: "Zed D.", img: face2Img, description: "I absolutely LOVE Medical and appreciate how much waiting time it has saved me. Thank you." },
        { name: "Camille S.", img: face3Img, description: "There is nothing worse than driving from clinic to clinic with two sick kids. Medimap is a life saver! " },
      ].map((user, index) => (
        <div
          key={index}
          className="bg-blue-50 p-6 rounded-xl"
        >
          <div className="flex gap-4">

            {/* Image */}
            <img
              src={user.img}
              alt={user.name}
              className="w-14 h-14 rounded-full object-cover"
            />

            {/* Content */}
            <div>
              <h4 className="font-semibold text-lg">
                {user.name}
              </h4>

              {/* Stars */}
              <div className="flex text-yellow-400 mb-2">
                ★ ★ ★ ★ ★
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm">
              {user.description}
              </p>
            </div>

          </div>
        </div>
      ))}

    </div>
  </div>
</section>

      
      {/* NEWSLETTER */}
   <section className="py-20 bg-blue-50">
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    {/* Left content */}
    <div>
      <h2 className="text-1xl font-semibold text-blue-700 mb-4">
        Join Our Newsletter
      </h2>
      <p className="text-4xl-gray-600 font-semibold text-2xl">
        Receive health & wellness updates and tips right to your inbox
      </p>
    </div>

    {/* Right card */}
   <div className="bg-white shadow-lg rounded-xl p-6 max-w-md w-full">
  <p className="text-gray-700 mb-3 font-medium">
    Email
  </p>

  <div className="flex gap-3">
    <input
      type="email"
      placeholder="Enter your email"
      className="flex-1 border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button className="bg-black text-white px-6 rounded-md hover:bg-blue-700 transition whitespace-nowrap">
      Subscribe
    </button>
  </div>
</div>


  </div>
</section>


      {/* DOCTORS */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
           <div className="flex items-center justify-between mb-12">
  {/* Left side text */}
  <div>
    <h1 className="text-sm tracking-widest text-gray-500 mb-2">
      OUR TEAM
    </h1>
    <h2 className="text-3xl font-bold">
      Our Doctor
    </h2>
  </div>

  {/* Right side arrows */}
  <div className="flex gap-3">
    <button className="w-10 h-10 rounded-full border flex items-center justify-center">
      <ArrowLeft size={18} />
    </button>
    <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
      <ArrowRight size={18} />
    </button>
  </div>
</div>


          <div className="grid md:grid-cols-4 gap-8">
          {/* Card */}
          {[

           {
             name: "Dr. Rajini Nigam",
             image: doctor1,
             title:"Neurosurgeon",
             rating: "680 Consults done",
            },

            {
             name: "Dr. Rajat Singh Bhalla",
             image: doctor2,
             title:"Psychiatrist",
             rating: "590 Consults done",
            },

            {
              name: "Dr. Rajat Singh Bhalla",
              image: doctor3,
              title: "Gynecologist",
              rating: "680 Consults done",
           
            },
            {
              name: "Dr. Mayank Agrwal",
              image: doctor4,
              title: "Neurologist",
              rating: "680 Consults done",

            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-md"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-82 w-full object-cover"
              />

              {/* Info card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 shadow">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.title}
                </p>

                 {/* Rating */}
                <div className="flex items-center gap-2 text-sm mb-2">
                  <span className="text-green-400">★</span>
                  {item.rating}
                  
                </div>
              </div>
             
            </div>
          ))}
        </div>
        </div>

      </section>
       <Footer/>

    </main>
 
  );
}
