const ScheduleSection = () => {
  return (
    <div className="mt-16">
      <h2 className="text-xl sm:text-2xl font-semibold">Select Schedule</h2>
      <p className="text-gray-500 mt-2 mb-8 text-sm sm:text-base">
        Access a wide variety of healthcare specialties, across India.
      </p>

      <hr className="border-gray-300 mb-6" />

      {/* Dates */}
      <h4 className="font-medium mb-4">Schedules Date</h4>
      <div className="flex flex-wrap gap-3 mb-10">
        
        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Sat</span>
          <span className="font-semibold text-sm sm:text-base">01</span>
        </div>

        
        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Sun</span>
          <span className="font-semibold text-sm sm:text-base">02</span>
        </div>

        
        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Mon</span>
          <span className="font-semibold text-sm sm:text-base">03</span>
        </div>


        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm">Tue</span>
          <span className="font-semibold text-sm sm:text-base">04</span>
        </div>

  
        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Wed</span>
          <span className="font-semibold text-sm sm:text-base">05</span>
        </div>

    
        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Thu</span>
          <span className="font-semibold text-sm sm:text-base">06</span>
        </div>

        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Fri</span>
          <span className="font-semibold text-sm sm:text-base">07</span>
        </div>

        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Sat</span>
          <span className="font-semibold text-sm sm:text-base">08</span>
        </div>


        <div className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:text-white">
          <span className="text-xs sm:text-sm text-gray-500">Sun</span>
          <span className="font-semibold text-sm sm:text-base">09</span>
        </div>
      </div>

      {/* Time */}
      <h4 className="font-medium mb-4">Schedules Time</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          03:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          03:30 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          04:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          04:30 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          05:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          05:30 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          06:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          06:30 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          07:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          07:30 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          08:00 PM
        </button>
        <button className="py-2 sm:py-3 rounded-lg border text-sm sm:text-base transition-all duration-300 hover:bg-yellow-400 hover:text-white hover:shadow-md">
          08:30 PM
        </button>
      </div>
    </div>
  );
};

export default ScheduleSection;
