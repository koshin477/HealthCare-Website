import { Building2, Users, CalendarDays } from "lucide-react";
import cbcLogo from "/src/assets/cbc.png";
import ctvLogo from "/src/assets/ctv.png";
import globalLogo from "/src/assets/global.png";
import cityNewsLogo from "/src/assets/citynews.png";

export default function StatsSection() {
  return (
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
              <p className="text-sm text-gray-500">Clinics Across the Country</p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-start gap-4">
            <Users className="text-orange-400" size={36} />
            <div>
              <p className="text-3xl font-bold text-orange-400">12M</p>
              <p className="text-sm text-gray-500">Canadians have used Health care</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-start gap-4">
            <CalendarDays className="text-blue-500" size={36} />
            <div>
              <p className="text-3xl font-bold text-blue-500">6,887</p>
              <p className="text-sm text-gray-500">Days saved waiting at clinics</p>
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
  );
}
