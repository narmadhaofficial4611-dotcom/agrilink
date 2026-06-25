'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Users, 
  MapPin, 
  Phone, 
  Calendar, 
  Search, 
  Filter, 
  ArrowLeftRight,
  Info,
  CheckCircle,
  Copy,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { LaborMatch } from '@/types';

export default function MatchesPage() {
  const { matches, refreshData, isLoading, showToast } = useApp();
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [maxDistance, setMaxDistance] = useState('All');

  // Contact Dialog Modal State
  const [activeMatch, setActiveMatch] = useState<LaborMatch | null>(null);
  const [detailMatch, setDetailMatch] = useState<LaborMatch | null>(null);

  useEffect(() => {
    refreshData();
  }, []);

  // Filter logic
  const filteredMatches = matches.filter((match) => {
    // Village/Name search filter
    const matchesSearch = 
      match.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      match.farmerName.toLowerCase().includes(searchTerm.toLowerCase());

    // Crop category filter
    const matchesCrop = selectedCrop === 'All' || match.cropType.toLowerCase().includes(selectedCrop.toLowerCase());

    // Distance filter
    const matchDist = maxDistance === 'All' || match.distance <= Number(maxDistance);

    return matchesSearch && matchesCrop && matchDist;
  });

  // Extract unique crop categories for filters
  const cropCategories = ['All', ...Array.from(new Set(matches.map(m => {
    if (m.cropType.includes('Paddy')) return 'Paddy';
    if (m.cropType.includes('Sugarcane')) return 'Sugarcane';
    if (m.cropType.includes('Cotton')) return 'Cotton';
    if (m.cropType.includes('Wheat')) return 'Wheat';
    return m.cropType;
  })))];

  const handleCopyNumber = (phone: string) => {
    navigator.clipboard.writeText(phone);
    showToast('Contact number copied to clipboard!', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      
      {/* Contact modal drawer overlay */}
      {activeMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setActiveMatch(null)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 space-y-4">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-450">
              <Phone className="w-5 h-5 animate-pulse" />
              <h3 className="text-lg font-bold">Contact Labor Provider</h3>
            </div>
            
            <div className="space-y-2 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
              <p className="text-xs text-slate-400">Name</p>
              <p className="text-sm font-bold">{activeMatch.farmerName}</p>
              
              <p className="text-xs text-slate-400 mt-2">Village Location</p>
              <p className="text-xs font-semibold">{activeMatch.village} (approx. {activeMatch.distance} km away)</p>

              <p className="text-xs text-slate-400 mt-2">Available Capacity</p>
              <p className="text-xs font-semibold">{activeMatch.availableWorkers} Workers ready</p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleCopyNumber(activeMatch.contactNumber)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Copy className="w-4 h-4" />
                Copy Phone: {activeMatch.contactNumber}
              </button>
              <a
                href={`tel:${activeMatch.contactNumber}`}
                className="w-full py-2.5 bg-slate-150 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 font-semibold text-center text-sm rounded-xl transition-all"
              >
                Direct Call Dial
              </a>
              <button
                onClick={() => setActiveMatch(null)}
                className="w-full py-2 text-slate-450 hover:text-slate-650 text-xs font-medium"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Match Details Drawer modal */}
      {detailMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setDetailMatch(null)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Info className="w-5 h-5" />
              <h3 className="text-lg font-bold">Exchange Link Details</h3>
            </div>
            
            <div className="space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide">Category</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{detailMatch.cropType}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide">Target Date</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{detailMatch.dateNeeded}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide">Workforce Size</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{detailMatch.availableWorkers} Workers</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide">Proximity</span>
                  <p className="font-semibold text-slate-850 dark:text-slate-200">{detailMatch.distance} km (Village Hub)</p>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-xs rounded-xl border border-emerald-100 dark:border-emerald-900/30 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-650 shrink-0 mt-0.5" />
                <span className="text-emerald-805 dark:text-emerald-400">Proximity verified. Travel costs are estimated at low rates because provider is within 15km range.</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setDetailMatch(null);
                  setActiveMatch(detailMatch);
                }}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all"
              >
                Contact
              </button>
              <button
                onClick={() => setDetailMatch(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-sm font-semibold rounded-xl transition-all"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Active Labor Matching</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time proximity matches linking your harvesting demands and worker pools together.
          </p>
        </div>
        
        {/* Dynamic update details */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-100 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-900/50">
          <Sparkles className="w-3.5 h-3.5" />
          Updated Instantly
        </div>
      </div>

      {/* FILTERS & SEARCH CONTROLS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        
        {/* Search Input */}
        <div className="relative w-full md:flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-405">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            placeholder="Search by Provider Name or Village..."
          />
        </div>

        {/* Crop filter */}
        <div className="flex gap-2 w-full md:w-auto shrink-0">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-405">
              <Filter className="w-4 h-4" />
            </div>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="block w-full pl-10 pr-8 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            >
              <option value="All">All Crops</option>
              {cropCategories.filter(c => c !== 'All').map((crop) => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Distance Proximity Filter */}
        <div className="flex gap-2 w-full md:w-auto shrink-0">
          <select
            value={maxDistance}
            onChange={(e) => setMaxDistance(e.target.value)}
            className="block w-full px-3.5 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
          >
            <option value="All">Any Distance Proximity</option>
            <option value="5">Within 5 km</option>
            <option value="15">Within 15 km</option>
            <option value="25">Within 25 km</option>
            <option value="45">Within 45 km</option>
          </select>
        </div>

      </div>

      {/* MATCH CARDS LIST GRID */}
      {isLoading ? (
        <div className="flex py-20 items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
        </div>
      ) : filteredMatches.length === 0 ? (
        /* Empty State */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 text-center rounded-2xl shadow-sm space-y-4">
          <div className="mx-auto h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
            <ArrowLeftRight className="w-8 h-8" />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h3 className="font-bold text-slate-805 dark:text-white">No Matching Records Found</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Try adjusting your village search keywords or widening your crop type filters.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <div 
              key={match.matchId} 
              className="bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Proximity badge and crop header */}
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    {match.cropType}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100/50 dark:bg-blue-950/20 dark:text-blue-300 dark:border-blue-900/50">
                    {match.distance} km away
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">{match.farmerName}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {match.village} Village
                  </p>
                </div>

                {/* Match capacities details */}
                <div className="grid grid-cols-2 gap-4 py-2 border-y border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Available Size</span>
                    <p className="text-sm font-bold mt-0.5">{match.availableWorkers} Workers</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Harvest Date</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {match.dateNeeded}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-4 flex gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setDetailMatch(match)}
                  className="flex-1 py-2 bg-slate-50 dark:bg-slate-950 text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-800 transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => setActiveMatch(match)}
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
                >
                  Contact Farmer
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
