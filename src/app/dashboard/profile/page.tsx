'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  ClipboardPlus, 
  UserCheck, 
  Clock, 
  Activity, 
  ShieldCheck,
  CheckCircle,
  FileText,
  Calendar
} from 'lucide-react';

export default function ProfilePage() {
  const { user, myRequests, myAvailabilities } = useApp();
  const [activeTab, setActiveTab] = useState<'requests' | 'availability'>('requests');

  // Construct mock activity history log list based on requests and details
  const activityLogs = [
    {
      id: 1,
      title: 'Farmer Profile Hydrated',
      desc: `Registered successfully from ${user?.village || 'village'} hub.`,
      time: 'Just now',
      icon: ShieldCheck,
      color: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-450'
    },
    ...myRequests.map((req, index) => ({
      id: 2 + index,
      title: `Created Demand for ${req.cropType}`,
      desc: `Requested ${req.workersNeeded} workers for ${req.landSize} Acres in ${req.village}.`,
      time: req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recently',
      icon: ClipboardPlus,
      color: 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-450'
    })),
    ...myAvailabilities.map((avail, index) => ({
      id: 20 + index,
      title: `Offered Labor Pool`,
      desc: `Registered pool of ${avail.workersAvailable} available workers in ${avail.village}.`,
      time: avail.createdAt ? new Date(avail.createdAt).toLocaleDateString() : 'Recently',
      icon: UserCheck,
      color: 'bg-teal-100 dark:bg-teal-950 text-teal-650 dark:text-teal-400'
    }))
  ].slice(0, 5); // limit to recent 5

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Farmer Profile</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your personal details, crop regional configurations, and history records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Card Info Panel (Left Column) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col items-center text-center space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold text-3xl shadow-inner">
              {user?.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                {user?.village}, {user?.district}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Account Credentials</h4>
            
            {/* Contact details */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs">
                <Phone className="w-4 h-4 text-slate-405" />
                <div>
                  <p className="text-slate-400">Registered Phone</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{user?.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <Mail className="w-4 h-4 text-slate-405" />
                <div>
                  <p className="text-slate-400">Registered Email</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <MapPin className="w-4 h-4 text-slate-405" />
                <div>
                  <p className="text-slate-400">District & State</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {user?.district}, {user?.state}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-xl text-xs flex gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span className="text-slate-600 dark:text-slate-350">
              Identity verified via **AWS Cognito User Pool** directory. Profile is active for village labor routing.
            </span>
          </div>
        </div>

        {/* Dynamic Activity History / Tabs Panel (Right Column) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* History Lists tab card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            {/* Tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveTab('requests')}
                className={`pb-2 text-sm font-bold border-b-2 transition-all mr-6 ${
                  activeTab === 'requests'
                    ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400'
                    : 'border-transparent text-slate-450 hover:text-slate-650'
                }`}
              >
                Labor Requests History ({myRequests.length})
              </button>
              <button
                onClick={() => setActiveTab('availability')}
                className={`pb-2 text-sm font-bold border-b-2 transition-all ${
                  activeTab === 'availability'
                    ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400'
                    : 'border-transparent text-slate-450 hover:text-slate-650'
                }`}
              >
                Labor Pools History ({myAvailabilities.length})
              </button>
            </div>

            {/* List */}
            <div className="mt-6 space-y-4">
              {activeTab === 'requests' ? (
                myRequests.length === 0 ? (
                  <p className="text-center py-6 text-xs text-slate-400">No requests submitted yet.</p>
                ) : (
                  myRequests.map((req) => (
                    <div key={req.requestId} className="flex justify-between items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 text-xs">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                            {req.cropType}
                          </span>
                          <span className="text-slate-400 flex items-center gap-0.5">
                            <MapPin className="w-3 h-3" />
                            {req.village}
                          </span>
                        </div>
                        <p className="font-bold text-sm">{req.workersNeeded} Workers Needed ({req.landSize} Acres)</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/20 dark:text-amber-400">
                          {req.status.toUpperCase()}
                        </span>
                        <p className="text-[10px] text-slate-450 flex items-center justify-end gap-1">
                          <Calendar className="w-3 h-3" />
                          Needed: {req.dateNeeded}
                        </p>
                      </div>
                    </div>
                  ))
                )
              ) : (
                myAvailabilities.length === 0 ? (
                  <p className="text-center py-6 text-xs text-slate-400">No availability Pools submitted yet.</p>
                ) : (
                  myAvailabilities.map((avail) => (
                    <div key={avail.availabilityId} className="flex justify-between items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 text-xs">
                      <div className="space-y-1">
                        <p className="font-bold text-sm">{avail.workersAvailable} Workers Offered Pool</p>
                        <p className="text-slate-455">Contact: {avail.contactInfo}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-800 border border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400">
                          ACTIVE
                        </span>
                        <p className="text-[10px] text-slate-450 flex items-center justify-end gap-1">
                          <Calendar className="w-3 h-3" />
                          From: {avail.availableDate}
                        </p>
                      </div>
                    </div>
                  ))
                )
              )}
            </div>
          </div>

          {/* Activity Logs timeline */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent Activity History</h3>
            </div>

            <div className="flow-root">
              <ul className="-mb-8">
                {activityLogs.map((log, index) => (
                  <li key={log.id}>
                    <div className="relative pb-8">
                      {/* Vertical line indicator */}
                      {index !== activityLogs.length - 1 && (
                        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-205 dark:bg-slate-800" aria-hidden="true" />
                      )}
                      <div className="relative flex space-x-3 items-start">
                        <div>
                          <span className={`h-8 w-8 rounded-lg flex items-center justify-center shadow-sm shrink-0 ${log.color}`}>
                            <log.icon className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 pt-1 flex justify-between gap-4">
                          <div className="text-xs">
                            <p className="font-bold text-slate-805 dark:text-slate-100">{log.title}</p>
                            <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">{log.desc}</p>
                          </div>
                          <div className="text-right text-[10px] whitespace-nowrap text-slate-400 font-semibold mt-1">
                            {log.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
