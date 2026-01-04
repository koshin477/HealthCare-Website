
import HeroSection from "../components/HeroSection";
import SpecialtySection from "../components/SpecialtySection";
import HowItWorks from "../components/HowItWorks";
import StatsSection from "../components/StatsSection";
import ClinicSection from "../components/ClinicSection";
import DoctorsSection from "../components/DoctorsSection";
import TestimonialSection from "../components/TestimonialSection";
import Newsletter from "../components/Newsletter";




export default function HomePage() {
  return (
    <main className="font-sans text-gray-800">


<HeroSection />
<SpecialtySection />
<HowItWorks />
<StatsSection />
<ClinicSection />
<TestimonialSection />
<Newsletter />
<DoctorsSection />

  </main>
 
  );
}
