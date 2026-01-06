
import HeroSection from "../components/home/HeroSection";
import SpecialtySection from "../components/home/SpecialtySection";
import HowItWorks from "../components/home/HowItWorks";
import StatsSection from "../components/home/StatsSection";
import ClinicSection from "../components/home/ClinicSection";
import DoctorsSection from "../components/home/DoctorsSection";
import TestimonialSection from "../components/home/TestimonialSection";
import Newsletter from "../components/home/Newsletter";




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
