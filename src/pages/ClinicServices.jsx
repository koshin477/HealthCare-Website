import HeroSection from "../components/services/HeroSection";
import ServiceDetails from "../components/services/ServiceDetails";
import ScheduleSection from "../components/services/ScheduleSection";

const ClinicServices = () => {

  return (
        <>
    
    <div className="max-w-full sm:max-w-3xl md:max-w-5xl lg:max-w-7xl mx-auto 
                px-4 sm:px-6 md:px-8 lg:px-6 py-6 sm:py-8 md:py-10">
        
      <HeroSection/>
      <ServiceDetails/>
      <ScheduleSection/>
  
    </div>
            
    </>
  );
  
}
export default ClinicServices;


