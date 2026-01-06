import doctorIcon from "/src/assets/doctor.png";
import departmentIcon from "/src/assets/department.png";
import patientIcon from "/src/assets/patient.png";
import experienceIcon from "/src/assets/experience.png";

const StatusSection = () => {
  return (
    <section className="bg-white py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 text-center">

        {/* Doctors */}
        <div className="bg-gray-50 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-yellow-50">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-100 flex items-center justify-center mb-3 sm:mb-4 transition group-hover:scale-110">
            <img src={doctorIcon} alt="Doctors" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-1 text-gray-800">50+</h3>
          <p className="text-gray-500 text-sm sm:text-base">Doctors</p>
        </div>

        {/* Departments */}
        <div className="bg-gray-50 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-yellow-50">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-100 flex items-center justify-center mb-3 sm:mb-4 transition group-hover:scale-110">
            <img src={departmentIcon} alt="Departments" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-1 text-gray-800">20+</h3>
          <p className="text-gray-500 text-sm sm:text-base">Departments</p>
        </div>

        {/* Patients */}
        <div className="bg-gray-50 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-yellow-50">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-100 flex items-center justify-center mb-3 sm:mb-4 transition group-hover:scale-110">
            <img src={patientIcon} alt="Patients" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-1 text-gray-800">10k+</h3>
          <p className="text-gray-500 text-sm sm:text-base">Patients</p>
        </div>

        {/* Experience */}
        <div className="bg-gray-50 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:bg-yellow-50">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-yellow-100 flex items-center justify-center mb-3 sm:mb-4 transition group-hover:scale-110">
            <img src={experienceIcon} alt="Experience" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-1 text-gray-800">15 Years</h3>
          <p className="text-gray-500 text-sm sm:text-base">Experience</p>
        </div>

      </div>
    </section>
  );
};

export default StatusSection;
