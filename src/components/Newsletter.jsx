export default function Newsletter() {
  return (
    <section className="py-12 md:py-20 bg-blue-50">
      <div className="
        max-w-6xl mx-auto px-4
        grid grid-cols-1 md:grid-cols-2
        gap-8 md:gap-12
        items-center
      ">

        {/* Left content */}
        <div className="text-center md:text-left">
          <h2 className="text-sm md:text-base font-semibold text-blue-700 mb-3">
            Join Our Newsletter
          </h2>

          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">
            Receive health & wellness updates and tips right to your inbox
          </p>
        </div>

        {/* Right card */}
        <div className="
          bg-white shadow-lg rounded-xl
          p-4 sm:p-6
          w-full max-w-md
          mx-auto md:mx-0
        ">
          <p className="text-gray-700 mb-2 font-medium text-sm">
            Email
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full border rounded-md
                px-4 py-2
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />

            <button className="
              bg-black text-white
              px-6 py-2
              rounded-md
              hover:bg-blue-700 transition
              whitespace-nowrap
            ">
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
