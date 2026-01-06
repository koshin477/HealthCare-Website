import aboutImage from "/src/assets/About.png"; 

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
      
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

      <div className="relative group">
        <img
          src={aboutImage}
          alt="Clinic"
          className="rounded-2xl shadow-md transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 rounded-2xl bg-black/20 group-hover:bg-black/30 transition"></div>
      </div>

    </section>
  );
};

export default HeroSection;
