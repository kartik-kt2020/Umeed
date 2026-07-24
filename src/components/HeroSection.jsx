import React, { useState } from 'react';
import { ShieldCheck, Search, Sparkles, MapPin, Users, Scan, ArrowRight, Heart, Baby, Eye, PhoneCall } from 'lucide-react';

export default function HeroSection({
  onOpenReportModal,
  onOpenSightingModal,
  onScrollToActiveCases,
  onSearchSubmit
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) onSearchSubmit(searchQuery);
    if (onScrollToActiveCases) onScrollToActiveCases();
  };

  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 bg-[#0B1F3A] overflow-hidden text-white">
      
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Headline Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Mission Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold text-orange-300">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span>Umeed (उम्मीद) • Community-Driven Missing Persons Platform</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
              Together, We Bring <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
                Hope Home.
              </span>
            </h1>

            {/* Mission Statement Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Every missing individual deserves a passionate community searching for them. Umeed empowers citizens, families, and authorities to report cases, verify location sightings, and bring loved ones home.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl mx-auto lg:mx-0 relative flex items-center bg-white p-2 rounded-2xl shadow-2xl border border-slate-200">
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search missing person by name, city, age..."
                className="w-full px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none placeholder-slate-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-md transition-all shrink-0"
              >
                Search Directory
              </button>
            </form>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenReportModal}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 text-sm"
              >
                <span>Report a Missing Person</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenSightingModal(null)}
                className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 backdrop-blur-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 text-sm"
              >
                <Eye className="w-4 h-4 text-orange-400" />
                <span>Report a Sighting</span>
              </button>
            </div>

            {/* Emergency Hotline note */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-bold text-rose-400">
                <PhoneCall className="w-4 h-4" /> Emergency Helplines:
              </span>
              <span>Police: <strong>112</strong></span>
              <span>•</span>
              <span>Childline: <strong>1098</strong></span>
            </div>

          </div>

          {/* Right Logo Graphic Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Outer Card with Logo Display */}
              <div className="bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-6 text-center">
                
                {/* Official Logo Banner */}
                <div className="relative mx-auto w-48 h-48 rounded-2xl bg-white p-2 shadow-2xl overflow-hidden border-2 border-orange-400">
                  <img
                    src="/logo.jpg"
                    alt="Umeed Logo Official"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight">
                    SEE IT. REPORT IT. FIND THEM.
                  </h3>
                  <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mt-1">
                    BRING HOPE • TOGETHER, WE BRING THEM HOME.
                  </p>
                </div>

                {/* Micro Stats Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-left">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Active Search Radius</p>
                    <p className="text-lg font-black text-white">34 States & UTs</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Child Safety First</p>
                    <p className="text-lg font-black text-rose-400">AMBER Queue</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
