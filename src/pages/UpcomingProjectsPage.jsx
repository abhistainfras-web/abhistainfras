import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PROPERTIES } from '../data/properties';
import { formatCurrencyValue } from '../components/PropertyCard';
import { MapPin, Download, ArrowRight, Sparkles, Calendar, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function UpcomingProjectsPage({ onOpenVisitModal }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || 'all';
  const [activeCity, setActiveCity] = useState(initialCity);

  useEffect(() => {
    const city = searchParams.get('city');
    if (city) {
      setActiveCity(city.toLowerCase());
    }
  }, [searchParams]);

  const upcoming = PROPERTIES.filter((p) => p.status === 'upcoming');
  const bngUpcoming = upcoming.filter((p) => p.city === 'Bengaluru');
  const hydUpcoming = upcoming.filter((p) => p.city === 'Hyderabad');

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
          <img src="/assets/abhista/home/about-banner.jpg" alt="Upcoming Projects" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#FDB813]">Upcoming Projects</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Upcoming Flagship Ventures
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover our prestigious upcoming villa enclaves and managed farmlands across Bengaluru and Hyderabad. Pre-register for early investor allocations.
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
              All Upcoming ({upcoming.length})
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
              <span>Bengaluru ({bngUpcoming.length})</span>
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
              <span>Hyderabad</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Bengaluru Upcoming Section */}
        {(activeCity === 'all' || activeCity === 'bengaluru') && (
          <div>
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#d99600]">Karnataka Priority Launches</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Bengaluru Upcoming Projects ({bngUpcoming.length})
                </h2>
              </div>
              <span className="text-xs text-blue-700 font-bold bg-blue-50 border border-blue-200 px-3 py-1 rounded-full hidden sm:inline">
                Pre-Launch Allotments Open
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {bngUpcoming.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-500 transition-all duration-300 hover:shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <Link to={`/projects/${item.id}`} className="aspect-[16/10] relative overflow-hidden bg-slate-100 block">
                      <img src={item.heroImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md">
                          {item.tag}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-900/90 text-[#FDB813] border border-[#FDB813]/30">
                          {item.city}
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                          <Link to={`/projects/${item.id}`}>{item.title}</Link>
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-[#d99600]" />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Plot / Villa Size</span>
                          <span className="text-xs font-bold text-slate-900">{item.plotSize}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Launch Price</span>
                          <span className="text-xs font-extrabold text-[#d99600]">{item.priceFormatted}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between gap-3 mt-4">
                    <Link
                      to={`/projects/${item.id}`}
                      className="text-xs font-bold text-slate-700 hover:text-slate-950 flex items-center gap-1"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => onOpenVisitModal && onOpenVisitModal(item)}
                      className="px-4 py-2.5 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                    >
                      Book Site Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hyderabad Upcoming Section */}
        {(activeCity === 'all' || activeCity === 'hyderabad') && (
          <div className="pt-4">
            <div className="flex items-end justify-between mb-8 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#d99600]">Telangana Pipeline</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Hyderabad Upcoming Projects
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Priority Pipeline</span>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-[#b37a00] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>New Expressways Launches In Pipeline</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Next-Gen Gated Communities in Hyderabad
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We are preparing upcoming high-yield plotted ventures along the Outer Ring Road (ORR) and Regional Ring Road (RRR). Meanwhile, explore our active ongoing Hyderabad ventures with immediate spot registrations: <strong>Arrjava Farms</strong> and <strong>Oak Tree Farms</strong>.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/ongoing-projects?city=hyderabad"
                  className="px-5 py-2.5 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                >
                  View Hyderabad Ongoing Projects &rarr;
                </Link>
                <Link
                  to="/completed-projects?city=hyderabad"
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  View Hyderabad Completed Landmarks
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Priority Allotment CTA Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FDB813]">Early Investor Priority</span>
            <h3 className="text-2xl sm:text-3xl font-bold">Reserve Pre-Launch Priority Allocation</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Register with our direct Madhapur developer desk to receive priority corner plot allotment, pre-launch pricing, and master layout CAD documents before general release.
            </p>
          </div>
          <button
            onClick={() => onOpenVisitModal && onOpenVisitModal(null)}
            className="px-8 py-4 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-md"
          >
            Book Site Visit
          </button>
        </div>

      </div>

    </div>
  );
}
