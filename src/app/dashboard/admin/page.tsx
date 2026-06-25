'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  BarChart3, 
  Users, 
  ClipboardPlus, 
  CheckCircle2, 
  MapPin, 
  Calendar,
  TrendingUp,
  Activity,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export default function AdminAnalyticsPage() {
  const { allRequests, allAvailabilities } = useApp();

  // Aggregate stats simulation
  const totalFarmersCount = 38; // Mock system aggregate count
  const totalRequestsCount = allRequests.length + 12; // active + history mock
  const totalAvailableWorkers = allAvailabilities.reduce((sum, av) => sum + av.workersAvailable, 0) + 120;
  const matchSuccessRate = 94.2; // % success matches

  // Custom Village Distribution Aggregates for custom SVG chart
  const villageStats = [
    { name: 'Karnal Hub', workers: 45, requests: 8 },
    { name: 'Mandya Hub', workers: 35, requests: 12 },
    { name: 'Bardoli Hub', workers: 30, requests: 6 },
    { name: 'Ramapuram Hub', workers: 28, requests: 15 },
    { name: 'Guntur Hub', workers: 22, requests: 9 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-600 dark:text-emerald-450" />
            System Admin Analytics
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Aggregate labor metrics, cooperative usage ratios, and seasonal village trends.
          </p>
        </div>
      </div>

      {/* ADMIN METRICS HIGHLIGHTS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Registered Farmers */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-650 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Farmers</span>
            <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalFarmersCount}</h4>
          </div>
        </div>

        {/* Total Requests Published */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-650 dark:text-blue-400 flex items-center justify-center shrink-0">
            <ClipboardPlus className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Requests</span>
            <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalRequestsCount}</h4>
          </div>
        </div>

        {/* Active Workers Pool */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-650 dark:text-teal-400 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Workers</span>
            <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalAvailableWorkers}</h4>
          </div>
        </div>

        {/* Matching Success Ratio */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-650 dark:text-purple-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Success Rate</span>
            <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">{matchSuccessRate}%</h4>
          </div>
        </div>

      </div>

      {/* DIAGRAMS & ANALYTICAL GRAPHICS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Line Chart (Weekly Demand Growth) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">Weekly Labor Demand Exchange</h3>
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">Past 6 Weeks</span>
          </div>

          {/* SVG Line Graph */}
          <div className="relative h-64 w-full px-2 mt-4">
            <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Horizontal Grid lines */}
              <line x1="0" y1="10" x2="100" y2="10" stroke="#f1f5f9" strokeWidth="0.3" className="dark:stroke-slate-800" />
              <line x1="0" y1="20" x2="100" y2="20" stroke="#f1f5f9" strokeWidth="0.3" className="dark:stroke-slate-800" />
              <line x1="0" y1="30" x2="100" y2="30" stroke="#f1f5f9" strokeWidth="0.3" className="dark:stroke-slate-800" />
              
              {/* Area path */}
              <path 
                d="M 5 35 Q 23 25, 41 30 T 77 12 T 95 8 L 95 38 L 5 38 Z" 
                fill="url(#gradient-area)" 
              />
              
              {/* Chart Line */}
              <path 
                d="M 5 35 Q 23 25, 41 30 T 77 12 T 95 8" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="1.2" 
                strokeLinecap="round" 
              />
              
              {/* Data points */}
              <circle cx="5" cy="35" r="1" fill="#10b981" />
              <circle cx="23" cy="25" r="1" fill="#10b981" />
              <circle cx="41" cy="30" r="1" fill="#10b981" />
              <circle cx="59" cy="22" r="1" fill="#10b981" />
              <circle cx="77" cy="12" r="1" fill="#10b981" />
              <circle cx="95" cy="8" r="1" fill="#10b981" />
            </svg>
            
            {/* Week labels */}
            <div className="flex justify-between items-center text-[9px] text-slate-400 font-semibold px-2 mt-2">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
              <span>Week 5</span>
              <span>Week 6 (Current)</span>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 italic text-center">
            Line chart illustrates increasing exchange link volume across villages during the monsoonal harvest season.
          </p>
        </div>

        {/* Right: Horizontal Bar Chart (Workforce Density by Village Hub) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">Workforce Density by Hub</h3>
            </div>
          </div>

          <div className="mt-4 space-y-5">
            {villageStats.map((stat) => (
              <div key={stat.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">{stat.name}</span>
                  <span className="text-emerald-700 dark:text-emerald-400">{stat.workers} Available Workers</span>
                </div>
                
                {/* Horizontal Bar progress */}
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                  {/* Workers density (emerald) */}
                  <div 
                    className="h-full bg-emerald-500 rounded-l-full" 
                    style={{ width: `${(stat.workers / 55) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] text-slate-400">
                  <span>{stat.requests} pending requests</span>
                  <span>Max limit: 55</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SYSTEM OPERATIONS BANNER */}
      <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-350 flex items-start gap-4 shadow-inner">
        <ShieldAlert className="w-6 h-6 shrink-0 text-amber-600 mt-0.5 animate-bounce" />
        <div className="text-xs space-y-1">
          <p className="font-bold">Agricultural Buffer Threshold Alert!</p>
          <p className="leading-relaxed">
            The system reports high harvesting overlap ratios in **Ramapuram Hub** with a supply-deficit warning. Automatic notifications have been queued to contractors in neighboring **Mandya Hub** (approx. 12 km range) to optimize crew schedules.
          </p>
        </div>
      </div>

    </div>
  );
}
