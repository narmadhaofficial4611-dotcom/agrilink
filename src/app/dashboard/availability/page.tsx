'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Phone, 
  ArrowRight, 
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  Briefcase
} from 'lucide-react';

export default function AvailabilityPage() {
  const { user, submitAvailability, isLoading } = useApp();
  const router = useRouter();

  // Form states
  const [workersAvailable, setWorkersAvailable] = useState('');
  const [availableDate, setAvailableDate] = useState('');
  const [village, setVillage] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  // UI States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Pre-fill village and contact phone on load
  useEffect(() => {
    if (user) {
      setVillage(user.village);
      setContactInfo(user.phone);
    }
  }, [user]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    const count = Number(workersAvailable);
    if (!workersAvailable) {
      newErrors.workersAvailable = 'Number of available workers is required.';
    } else if (isNaN(count) || count <= 0 || !Number.isInteger(count)) {
      newErrors.workersAvailable = 'Must be a positive whole number.';
    }

    if (!availableDate) {
      newErrors.availableDate = 'Available date is required.';
    } else {
      const selected = new Date(availableDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected < today) {
        newErrors.availableDate = 'Date cannot be in the past.';
      }
    }

    if (!village.trim()) newErrors.village = 'Village name is required.';
    if (!contactInfo.trim()) newErrors.contactInfo = 'Contact number or detail is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const success = await submitAvailability({
      workersAvailable: parseInt(workersAvailable),
      availableDate,
      village,
      contactInfo
    });

    if (success) {
      setFormSubmitted(true);
      // Clear specific input fields
      setWorkersAvailable('');
      setAvailableDate('');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Offer Labor Pool</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Publish details about your active workforce or harvesting groups to match with local farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Form Container */}
        <div className="md:col-span-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          
          {formSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-650 dark:text-teal-400 flex items-center justify-center">
                <Users className="w-6 h-6 animate-bounce" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Labor Availability Published!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Your workforce supply pool has been registered. Nearby farmers who need workers for their harvest can now view and match with you.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-sm font-semibold rounded-xl hover:bg-slate-55 dark:hover:bg-slate-800 transition-colors"
                >
                  Publish Another Group
                </button>
                <button
                  onClick={() => router.push('/dashboard/matches')}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-md transition-colors"
                >
                  View Active Matches
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Workers Available */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Number of Workers Available
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Users className="h-4 w-4" />
                    </div>
                    <input
                      type="number"
                      value={workersAvailable}
                      onChange={(e) => {
                        setWorkersAvailable(e.target.value);
                        if (errors.workersAvailable) setErrors(prev => ({ ...prev, workersAvailable: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.workersAvailable ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="e.g. 20"
                    />
                  </div>
                  {errors.workersAvailable && <p className="mt-1 text-xs text-red-650">{errors.workersAvailable}</p>}
                </div>

                {/* Available Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Available From Date
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <input
                      type="date"
                      value={availableDate}
                      onChange={(e) => {
                        setAvailableDate(e.target.value);
                        if (errors.availableDate) setErrors(prev => ({ ...prev, availableDate: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.availableDate ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.availableDate && <p className="mt-1 text-xs text-red-655">{errors.availableDate}</p>}
                </div>

                {/* Village */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Village / Hub Location
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => {
                        setVillage(e.target.value);
                        if (errors.village) setErrors(prev => ({ ...prev, village: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.village ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="Current village"
                    />
                  </div>
                  {errors.village && <p className="mt-1 text-xs text-red-655">{errors.village}</p>}
                </div>

                {/* Contact Information */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Contact Number / Details
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      value={contactInfo}
                      onChange={(e) => {
                        setContactInfo(e.target.value);
                        if (errors.contactInfo) setErrors(prev => ({ ...prev, contactInfo: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.contactInfo ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="Contact number for farmers"
                    />
                  </div>
                  {errors.contactInfo && <p className="mt-1 text-xs text-red-655">{errors.contactInfo}</p>}
                </div>

              </div>

              {/* Submit button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-teal-600 hover:bg-teal-700 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    'Publish Labor Pool'
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Dynamic Help Cards */}
        <div className="md:col-span-4 space-y-6">
          
          <div className="p-6 rounded-2xl bg-teal-55/40 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/30 space-y-4">
            <h3 className="font-bold text-sm text-teal-850 dark:text-teal-300 flex items-center gap-1.5">
              <Briefcase className="w-5 h-5 text-teal-650" />
              Who posts Labor Pools?
            </h3>
            <ul className="space-y-3 text-xs text-slate-650 dark:text-slate-350 leading-relaxed list-disc list-inside">
              <li>**Individual Farmers** sharing idle workforce during crop staggered delays.</li>
              <li>**Labor Contractors (Agents)** advertising local harvesting squads.</li>
              <li>**Agricultural Cooperatives** managing combined village resources.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Verified Providers Code
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Keep contact information valid. Farmers directly call you when matches are made. Wage coordination is negotiated entirely between matches.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
