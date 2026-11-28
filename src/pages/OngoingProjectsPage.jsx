import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PROPERTIES } from '../data/properties';
import { formatCurrencyValue } from '../components/PropertyCard';
import { MapPin, ArrowRight, ShieldCheck, CheckCircle2, Trees, Sparkles } from 'lucide-react';

export default function OngoingProjectsPage({ onOpenVisitModal }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || 'all';
  const [activeCity, setActiveCity] = useState(initialCity);

  useEffect(() => {
    const city = searchParams.get('city');
    if (city) {
      setActiveCity(city.toLowerCase());
    }
  }, [searchParams]);

  const ongoing = PROPERTIES.filter((p) => p.status === 'ongoing');
  const hydOngoing = ongoing.filter((p) => p.city === 'Hyderabad');
  const bngOngoing = ongoing.filter((p) => p.city === 'Bengaluru');

  const handleCityChange = (city) => {
    setActiveCity(city);
    if (city === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ city });
    }
  };

  return (
    <div className="pt-24 pb-24 bg-slate-50 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/assets/abhista/home/about-banner.jpg" alt="Ongoing Projects" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#FDB813]">Ongoing Projects</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Active Ongoing Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct developer stewardship, company-owned earthmoving machinery, and 100% verified legal link titles across Hyderabad & Bengaluru.
          </p>

          {/* City Filter Pills */}
          <div className="pt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => handleCityChange('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCity === 'all'
                  ? 'bg-[#FDB813] text-slate-950 font-black shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
              }`}
            >
              All Cities ({ongoing.length})
            </button>
            <button
              onClick={() => handleCityChange('hyderabad')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeCity === 'hyderabad'
                  ? 'bg-[#FDB813] text-slate-950 font-black shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Hyderabad ({hydOngoing.length})</span>
            </button>
            <button
              onClick={() => handleCityChange('bengaluru')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeCity === 'bengaluru'
                  ? 'bg-[#FDB813] text-slate-950 font-black shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Bengaluru</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Hyderabad Section */}
        {(activeCity === 'all' || activeCity === 'hyderabad') && (
          <div>
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#d99600]">Telangana</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Hyderabad Ongoing Projects ({hydOngoing.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Immediate Spot Registration</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {hydOngoing.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-500 transition-all duration-300 hover:shadow-xl flex flex-col justify-between group"
                >
                  <Link to={`/projects/${item.id}`} className="aspect-[16/10] relative overflow-hidden bg-slate-100 block">
                    <img src={item.heroImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/95 text-slate-900 shadow-md">
                        {item.tag}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-[#d99600] uppercase block">{item.enclave}</span>
                      <Link to={`/projects/${item.id}`}>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#d99600] transition-colors mt-0.5">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">{item.subtitle}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-center text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Plot Size</span>
                          <span className="font-extrabold text-slate-900">{item.plotSize}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Starting Investment</span>
                          <span className="font-extrabold text-[#d99600]">{item.priceFormatted}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <Link to={`/projects/${item.id}`} className="text-xs font-bold text-slate-700 hover:text-slate-950 flex items-center gap-1">
                        <span>View CAD Layout</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => onOpenVisitModal && onOpenVisitModal({
                          title: `Site Visit - ${item.title}`,
                          location: item.location
                        })}
                        className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FDB813] hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider transition-all"
                      >
                        Book Site Visit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bengaluru Section */}
        {(activeCity === 'all' || activeCity === 'bengaluru') && (
          <div className="pt-4">
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#d99600]">Karnataka</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Bengaluru Ongoing Projects
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Expansion Hub</span>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next Expansion Phases In Preparation</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Bengaluru New Farmland Phases Launching Soon
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Following our 7 delivered landmark projects across Bengaluru, new phases in the South Bengaluru expansion belt are currently completing layout demarcations. Explore our upcoming flagship Bengaluru launches: <strong>Polam</strong> and <strong>Serene Villas</strong>.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/upcoming-projects?city=bengaluru"
                  className="px-5 py-2.5 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                >
                  View Bengaluru Upcoming Projects &rarr;
                </Link>
                <Link
                  to="/completed-projects?city=bengaluru"
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  View 7 Bengaluru Delivered Landmarks
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
