import React, { useState } from 'react';
import { Shield, ShieldAlert, Baby, Search, Filter, AlertTriangle, Eye, PhoneCall, HeartHandshake, CheckCircle2, Clock } from 'lucide-react';

export default function MissingChildrenPortal({
  cases = [],
  onSelectCase,
  onOpenSightingModal,
  onOpenReportModal
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [ageRangeFilter, setAgeRangeFilter] = useState('all'); // 'all', 'toddler' (0-5), 'child' (6-12), 'teen' (13-17)
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'Active', 'Found'

  // Filter cases for children (under 18 or category Children/Teen)
  const childCases = cases.filter(item => {
    const isChild = item.isChild || item.category === 'Children' || (typeof item.age === 'number' && item.age < 18);
    if (!isChild) return false;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchCity = item.city.toLowerCase().includes(q) || item.location.toLowerCase().includes(q);
      const matchId = item.id.toLowerCase().includes(q);
      if (!matchName && !matchCity && !matchId) return false;
    }

    // Age range filter
    if (ageRangeFilter !== 'all') {
      const age = parseInt(item.age);
      if (isNaN(age)) return true;
      if (ageRangeFilter === 'toddler' && age > 5) return false;
      if (ageRangeFilter === 'child' && (age < 6 || age > 12)) return false;
      if (ageRangeFilter === 'teen' && (age < 13 || age > 17)) return false;
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (item.status !== statusFilter) return false;
    }

    return true;
  });

  const activeCount = cases.filter(c => (c.isChild || c.category === 'Children' || parseInt(c.age) < 18) && c.status === 'Active').length;
  const foundCount = cases.filter(c => (c.isChild || c.category === 'Children' || parseInt(c.age) < 18) && c.status === 'Found').length;

  return (
    <div className="pt-24 pb-16 bg-slate-900 text-white min-h-screen">
      
      {/* Protective AMBER Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-900 via-crimson-900 to-rose-950 p-6 md:p-8 border border-rose-500/30 shadow-2xl">
          
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-600/30 border border-rose-500/50 flex items-center justify-center shrink-0 text-rose-400 shadow-lg animate-pulse">
                <Baby className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-600 text-white uppercase tracking-wider shadow">
                    AMBER Alert Focus
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Child Protection Grid
                  </span>
                </div>
                <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                  Missing Children Protection Portal
                </h1>
                <p className="text-slate-300 text-sm md:text-base mt-1 max-w-2xl">
                  Dedicated, high-priority alert system for missing minors under 18. Every child case is monitored by community guardians and law enforcement.
                </p>
              </div>
            </div>

            {/* Quick Metrics & CTA */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0 border-t lg:border-t-0 lg:border-l border-rose-500/30 pt-4 lg:pt-0 lg:pl-6">
              <div className="bg-slate-950/60 px-4 py-2.5 rounded-2xl border border-rose-500/20 text-center flex-1 lg:flex-none">
                <p className="text-[10px] uppercase font-bold text-rose-300">Active Alerts</p>
                <p className="text-2xl font-black text-rose-400">{activeCount}</p>
              </div>
              <div className="bg-slate-950/60 px-4 py-2.5 rounded-2xl border border-emerald-500/20 text-center flex-1 lg:flex-none">
                <p className="text-[10px] uppercase font-bold text-emerald-300">Reunited Minors</p>
                <p className="text-2xl font-black text-emerald-400">{foundCount}</p>
              </div>
              <button
                onClick={onOpenReportModal}
                className="w-full lg:w-auto px-5 py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-rose-600/30 hover:scale-105 transition-all text-center"
              >
                Report Missing Child
              </button>
            </div>
          </div>

          {/* Child Safety Shield Notice */}
          <div className="mt-6 pt-4 border-t border-rose-500/20 flex flex-wrap items-center justify-between text-xs text-rose-200/90 gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Enhanced Protection Layer:</strong> Sightings and comments on child cases pass through instant moderation queue before public display.
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span>National Helpline: <strong className="text-rose-400">1098 (Childline)</strong></span>
              <span>•</span>
              <span>Police Helpline: <strong className="text-blue-400">112</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search child's name, city, case ID..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-400 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Age Filter */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
              <span className="text-slate-400 font-medium">Age:</span>
              <select
                value={ageRangeFilter}
                onChange={(e) => setAgeRangeFilter(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-slate-900">All Ages (&lt;18)</option>
                <option value="toddler" className="bg-slate-900">0 - 5 yrs (Toddlers)</option>
                <option value="child" className="bg-slate-900">6 - 12 yrs (Children)</option>
                <option value="teen" className="bg-slate-900">13 - 17 yrs (Teens)</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
              <span className="text-slate-400 font-medium">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-slate-900">All Statuses</option>
                <option value="Active" className="bg-slate-900">Active Search</option>
                <option value="Found" className="bg-slate-900">Reunited / Found</option>
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* Children Cases Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {childCases.length === 0 ? (
          <div className="bg-slate-800/50 rounded-3xl border border-slate-700 p-12 text-center">
            <Baby className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">No Child Cases Match Your Filter</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Try adjusting your search criteria or clear your filters to view all reported missing minors.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {childCases.map((item) => {
              const isFound = item.status === 'Found';

              return (
                <div
                  key={item.id}
                  className={`group relative rounded-3xl bg-slate-800/90 border transition-all duration-300 overflow-hidden shadow-xl hover:-translate-y-1 hover:shadow-2xl ${
                    isFound
                      ? 'border-emerald-500/40 bg-gradient-to-b from-slate-800/90 to-emerald-950/30'
                      : item.urgent
                      ? 'border-rose-500/60 ring-2 ring-rose-500/20'
                      : 'border-slate-700 hover:border-rose-500/40'
                  }`}
                >
                  {/* Photo & Badge */}
                  <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.photo}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Top Status Tags */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-lg ${
                        isFound
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white animate-pulse'
                      }`}>
                        {isFound ? '✓ Reunited' : item.urgent ? '🚨 CRITICAL CHILD ALERT' : 'ACTIVE CHILD ALERT'}
                      </span>
                      
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/80 text-rose-300 border border-rose-500/30 backdrop-blur-md">
                        {item.id}
                      </span>
                    </div>

                    {/* Bottom Overlay Info */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="flex items-end justify-between text-white">
                        <div>
                          <h3 className="text-xl font-black tracking-tight leading-tight drop-shadow-md">
                            {item.name}
                          </h3>
                          <p className="text-xs text-rose-200 font-semibold drop-shadow">
                            {item.age} years old • {item.gender}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold text-slate-300 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700">
                          {item.missingDays === 0 ? 'Missing Today' : `${item.missingDays} days missing`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-4">
                    
                    {/* Location & Last Seen */}
                    <div className="space-y-1.5 text-xs text-slate-300">
                      <p className="flex items-center gap-1.5 font-semibold text-rose-300">
                        <span>📍</span>
                        <span className="truncate">{item.location}</span>
                      </p>
                      <p className="line-clamp-2 text-slate-400">
                        <strong className="text-slate-300">Last Seen:</strong> {item.lastSeen}
                      </p>
                    </div>

                    {/* Clothing & Marks */}
                    <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-700/60 text-xs space-y-1 text-slate-300">
                      <p className="truncate">
                        <strong className="text-rose-400">Clothes:</strong> {item.clothes || 'Standard attire'}
                      </p>
                      <p className="truncate">
                        <strong className="text-amber-400">Marks:</strong> {item.marks || 'None'}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        onClick={() => onSelectCase(item)}
                        className="w-full py-2.5 px-3 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Case File</span>
                      </button>

                      <button
                        onClick={() => onOpenSightingModal(item)}
                        className="w-full py-2.5 px-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                      >
                        <span>I've Seen Them</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
