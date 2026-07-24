import React, { useState } from 'react';
import { Search, Map, LayoutGrid, Filter, Eye, AlertCircle, CheckCircle2, Shield, Calendar, MapPin } from 'lucide-react';
import LeafletMap from './LeafletMap';

export default function ActiveCasesSection({
  cases = [],
  onSelectCase,
  onOpenSightingModal
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all', 'Children', 'Elderly', 'Adult', 'Teen'
  const [genderFilter, setGenderFilter] = useState('all'); // 'all', 'Male', 'Female'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'Active', 'Found', 'Cold'
  const [cityFilter, setCityFilter] = useState('all');

  // Unique cities list for dropdown
  const citiesList = Array.from(new Set(cases.map(c => c.city).filter(Boolean)));

  const filteredCases = cases.filter(item => {
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchCity = (item.city || '').toLowerCase().includes(q) || (item.location || '').toLowerCase().includes(q);
      const matchId = item.id.toLowerCase().includes(q);
      if (!matchName && !matchCity && !matchId) return false;
    }

    // Category filter
    if (categoryFilter !== 'all') {
      if (categoryFilter === 'Children') {
        const isChild = item.isChild || item.category === 'Children' || parseInt(item.age) < 18;
        if (!isChild) return false;
      } else if (item.category !== categoryFilter) {
        return false;
      }
    }

    // Gender filter
    if (genderFilter !== 'all' && item.gender !== genderFilter) {
      return false;
    }

    // Status filter
    if (statusFilter !== 'all' && item.status !== statusFilter) {
      return false;
    }

    // City filter
    if (cityFilter !== 'all' && item.city !== cityFilter) {
      return false;
    }

    return true;
  });

  return (
    <section id="active-cases" className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
                Community Directory
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Showing {filteredCases.length} reported cases
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Active Missing Persons Cases
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Browse, search, and filter verified missing reports. If you recognize anyone, click "I've Seen Them" to submit an instant location tip.
            </p>
          </div>

          {/* View Mode Switcher (Grid vs Map) */}
          <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-sm shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Grid View</span>
            </button>
            
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                viewMode === 'map'
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Interactive Map</span>
            </button>
          </div>
        </div>

        {/* Search & Comprehensive Filters Bar */}
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-md mb-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            
            {/* Search Input */}
            <div className="relative sm:col-span-2">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, city, area, or case ID..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-xs font-medium focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
              />
            </div>

            {/* Age/Category Filter */}
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-xs font-medium focus:outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
              >
                <option value="all">Category (All)</option>
                <option value="Children">Missing Children (&lt;18)</option>
                <option value="Elderly">Elderly (&gt;60)</option>
                <option value="Adult">Adults</option>
                <option value="Teen">Teens</option>
              </select>
            </div>

            {/* City Filter */}
            <div>
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-xs font-medium focus:outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
              >
                <option value="all">City / Region (All)</option>
                {citiesList.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-xs font-medium focus:outline-none focus:border-orange-500 focus:bg-white cursor-pointer"
              >
                <option value="all">Status (All)</option>
                <option value="Active">Active Search</option>
                <option value="Found">Reunited / Found</option>
                <option value="Cold">Cold Case</option>
              </select>
            </div>

          </div>
        </div>

        {/* View Render: Grid vs Map */}
        {viewMode === 'map' ? (
          <div className="space-y-4">
            <LeafletMap
              cases={filteredCases}
              onSelectCase={onSelectCase}
              height="550px"
              zoom={5}
            />
            <p className="text-center text-xs text-slate-500">
              💡 <strong>Tip:</strong> Click on any map marker to inspect case photo, details, and open the full case file.
            </p>
          </div>
        ) : (
          <div>
            {filteredCases.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
                <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-900 mb-1">No Matching Cases Found</h3>
                <p className="text-slate-500 text-xs max-w-sm mx-auto">
                  Try adjusting your search criteria, city, or status filter to locate relevant cases.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCases.map((item) => {
                  const isFound = item.status === 'Found';
                  const isChild = item.isChild || item.category === 'Children' || parseInt(item.age) < 18;

                  return (
                    <div
                      key={item.id}
                      className={`group relative rounded-3xl bg-white border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                        isFound
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : isChild
                          ? 'border-rose-200 ring-2 ring-rose-500/10'
                          : 'border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      {/* Photo Header */}
                      <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                        <img
                          src={item.photo}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow ${
                            isFound
                              ? 'bg-emerald-600 text-white'
                              : isChild
                              ? 'bg-rose-600 text-white animate-pulse'
                              : 'bg-orange-500 text-white'
                          }`}>
                            {isFound ? '✓ Reunited' : isChild ? '🚨 Child Alert' : 'Active Case'}
                          </span>

                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/80 text-white border border-white/20 backdrop-blur-md">
                            {item.id}
                          </span>
                        </div>

                        {/* Bottom Overlay Info */}
                        <div className="absolute bottom-3 left-4 right-4 text-white">
                          <h3 className="text-xl font-black tracking-tight leading-tight drop-shadow">
                            {item.name}
                          </h3>
                          <p className="text-xs text-slate-200 font-semibold drop-shadow">
                            {item.age} yrs • {item.gender} • {item.category || 'General'}
                          </p>
                        </div>
                      </div>

                      {/* Details Body */}
                      <div className="p-5 space-y-3">
                        
                        <div className="space-y-1 text-xs text-slate-600">
                          <p className="flex items-center gap-1.5 font-bold text-slate-800">
                            <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                            <span className="truncate">{item.location}</span>
                          </p>
                          <p className="line-clamp-2 text-slate-600">
                            <strong className="text-slate-900">Last Seen:</strong> {item.lastSeen}
                          </p>
                        </div>

                        {/* Distinguishing Info */}
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 space-y-0.5">
                          <p className="truncate"><strong>Clothes:</strong> {item.clothes || 'N/A'}</p>
                          <p className="truncate"><strong>Marks:</strong> {item.marks || 'N/A'}</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            onClick={() => onSelectCase(item)}
                            className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Case File</span>
                          </button>

                          <button
                            onClick={() => onOpenSightingModal(item)}
                            className="w-full py-2 px-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1"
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
        )}

      </div>
    </section>
  );
}
