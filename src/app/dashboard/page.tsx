'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  ClipboardPlus, 
  UserCheck, 
  Users, 
  Brain, 
  User, 
  ArrowRight,
  MapPin,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  ArrowLeftRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user, stats, myRequests, myAvailabilities, matches, refreshData } = useApp();

  // Refresh page data when page loads
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const quickActions = [
    {
      title: 'Request Labor',
      desc: 'Post a new harvest workforce requirement.',
      href: '/dashboard/request',
      color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50',
      icon: ClipboardPlus
    },
    {
      title: 'Offer Labor',
      desc: 'Publish your available workforce pool.',
      href: '/dashboard/availability',
      color: 'bg-teal-50 text-teal-700 dark:bg-teal-950/30 dark:text-teal-400 border-teal-100 dark:border-teal-900/50',
      icon: UserCheck
    },
    {
      title: 'Find Matches',
      desc: 'View matching workers or demands near you.',
      href: '/dashboard/matches',
      color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-100 dark:border-blue-900/50',
      icon: Users
    },
    {
      title: 'AI Labor Forecast',
      desc: 'Predict workforce sizes & hiring timelines.',
      href: '/dashboard/prediction',
      color: 'bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400 border-purple-100 dark:border-purple-900/50',
      icon: Brain
    },
    {
      title: 'My Profile',
      desc: 'Manage village details and account information.',
      href: '/dashboard/profile',
      color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-100 dark:border-amber-900/50',
      icon: User
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between p-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-xl shadow-emerald-700/10">
        <div>
          <h2 className="text-2xl font-bold">Hello, {user?.name}!</h2>
          <p className="text-emerald-100 text-sm mt-1">
            Welcome to your smart farm manager. You are connected to the <span className="underline font-semibold">{user?.village}</span> labor exchange.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <Link
            href="/dashboard/prediction"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white text-emerald-850 rounded-xl hover:bg-slate-50 transition-all shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Predict Labor Needs
          </Link>
        </div>
      </div>

      {/* STATISTICS CARDS GRID */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Live Statistics</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Active Requests */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <ClipboardPlus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Active Demand Requests</p>
              <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.activeRequests}</h4>
            </div>
            <div className="absolute top-2 right-2 text-[10px] text-slate-400 font-semibold">Total Pending</div>
          </div>

          {/* Available Workers */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Available Workers In Area</p>
              <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.availableWorkers}</h4>
            </div>
            <div className="absolute top-2 right-2 text-[10px] text-slate-400 font-semibold">Ready Pool</div>
          </div>

          {/* Successful Matches */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Successful Matchings</p>
              <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">{stats.successfulMatches}</h4>
            </div>
            <div className="absolute top-2 right-2 text-[10px] text-slate-400 font-semibold">Completed Links</div>
          </div>

        </div>
      </div>

      {/* QUICK ACTIONS SECTION */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickActions.map((act) => (
            <Link
              key={act.title}
              href={act.href}
              className={`p-4 border rounded-2xl flex flex-col justify-between hover:shadow-md transition-all group ${act.color}`}
            >
              <act.icon className="w-6 h-6 mb-3 transition-transform group-hover:scale-110" />
              <div>
                <h4 className="font-bold text-sm tracking-tight">{act.title}</h4>
                <p className="text-[10px] opacity-75 mt-1 leading-normal hidden sm:block">{act.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* DATA SUMMARY COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: My Requests and Availabilities */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Active Labor Requests */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ClipboardPlus className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">My Active Labor Requests</h3>
              </div>
              <Link href="/dashboard/request" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-0.5">
                New Request <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="mt-4 space-y-4">
              {myRequests.length === 0 ? (
                <div className="text-center py-8 text-slate-400 space-y-2">
                  <p className="text-sm">You have not published any labor requests.</p>
                  <p className="text-xs text-slate-500">Need harvesters? Create a request to broadcast to nearby labor groups.</p>
                </div>
              ) : (
                myRequests.slice(0, 3).map((req) => (
                  <div key={req.requestId} className="flex justify-between items-start p-4 rounded-xl bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-850">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          {req.cropType}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {req.village}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-855 dark:text-slate-100">
                        {req.workersNeeded} Workers Needed for {req.landSize} Acres
                      </p>
                      {req.additionalNotes && (
                        <p className="text-[11px] text-slate-500 line-clamp-1 italic">&ldquo;{req.additionalNotes}&rdquo;</p>
                      )}
                    </div>
                    <div className="text-right space-y-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-250 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40">
                        <Clock className="w-3 h-3 animate-spin" />
                        {req.status.toUpperCase()}
                      </span>
                      <p className="text-[10px] text-slate-400 flex items-center justify-end gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {req.dateNeeded}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* My Availabilities */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-teal-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">My Labor Availabilities Offered</h3>
              </div>
              <Link href="/dashboard/availability" className="text-xs font-bold text-teal-600 hover:underline flex items-center gap-0.5">
                Offer Labor <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="mt-4 space-y-4">
              {myAvailabilities.length === 0 ? (
                <div className="text-center py-8 text-slate-400 space-y-2">
                  <p className="text-sm">You have not published any availability posts.</p>
                  <p className="text-xs text-slate-500">Have workers ready to harvest? Create a post to connect with nearby demands.</p>
                </div>
              ) : (
                myAvailabilities.slice(0, 3).map((avail) => (
                  <div key={avail.availabilityId} className="flex justify-between items-start p-4 rounded-xl bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-850">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {avail.village}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-855 dark:text-slate-100">
                        {avail.workersAvailable} Workers Pool Available
                      </p>
                      <p className="text-xs text-slate-400 truncate">Contact Info: <span className="font-semibold text-slate-600 dark:text-slate-350">{avail.contactInfo}</span></p>
                    </div>
                    <div className="text-right space-y-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40">
                        <CheckCircle className="w-3 h-3" />
                        ACTIVE
                      </span>
                      <p className="text-[10px] text-slate-400 flex items-center justify-end gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {avail.availableDate}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Proximity Matches */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-full flex flex-col">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent Proximity Matches</h3>
              </div>
            </div>

            <div className="mt-4 flex-1 space-y-4">
              {matches.length === 0 ? (
                <div className="text-center py-12 text-slate-450 space-y-2">
                  <p className="text-sm">No matches found yet.</p>
                  <p className="text-xs">Submit a request or availability in nearby village coordinates to generate match routes.</p>
                </div>
              ) : (
                matches.slice(0, 4).map((match) => (
                  <div key={match.matchId} className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/20 dark:border-blue-900/30 dark:bg-blue-950/10 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-100 truncate">{match.farmerName}</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[10px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-100/50 dark:border-blue-900/50">
                        {match.distance} km
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-250">
                        {match.availableWorkers} Workers available for {match.cropType}
                      </p>
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>{match.village} Village</span>
                        <span>Date: {match.dateNeeded}</span>
                      </div>
                    </div>

                    <div className="pt-1.5 border-t border-slate-150 dark:border-slate-800 flex justify-between items-center">
                      <span className="text-[10px] text-slate-450 font-medium">Contact: {match.contactNumber}</span>
                      <Link 
                        href="/dashboard/matches" 
                        className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                      >
                        Contact <ArrowRight className="w-2.5 h-2.5 ml-0.5" />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {matches.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-105 dark:border-slate-800">
                <Link
                  href="/dashboard/matches"
                  className="w-full py-2.5 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-blue-750 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-950/40 text-center font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
                >
                  View All Matching Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
