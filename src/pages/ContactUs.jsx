import React from "react";
import contactImg from "../assets/contact.png";
import PageHeader from "../components/contactus/PageHeader";
import InfoCard from "../components/contactus/InfoCard";
import ContactForm from "../components/contactus/ContactForm";

export default function ContactUs() {
  return (
    <>
 

      <main className="bg-gray-50">
  <PageHeader/>

  <section className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-12 items-start">

    <div className="space-y-8">
      <div className="relative">
        <img src={contactImg} alt="Clinic" className="rounded-2xl shadow-md" />
        <div className="absolute inset-0 rounded-2xl bg-black/20"></div>
      </div>

      <InfoCard/>

      {/* Map inline */}
      <iframe
        title="clinic-map"
        className="w-full h-64 rounded-xl border"
        src="https://www.google.com/maps?q=Delhi&output=embed"
      ></iframe>
    </div>

    
    <ContactForm />
  </section>
</main>


    </>
  );
}
