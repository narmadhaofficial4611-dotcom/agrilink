'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { 
  Sprout, 
  MapPin, 
  Calendar, 
  Users, 
  FileText, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Clock
} from 'lucide-react';

export default function RequestLaborPage() {
  const { user, submitRequest, isLoading, showToast } = useApp();
  const router = useRouter();

  // Form states
  const [cropType, setCropType] = useState('');
  const [landSize, setLandSize] = useState('');
  const [workersNeeded, setWorkersNeeded] = useState('');
  const [dateNeeded, setDateNeeded] = useState('');
  const [village, setVillage] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // UI States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Pre-fill village with user's village on load
  useEffect(() => {
    if (user) {
      setVillage(user.village);
    }
  }, [user]);

  const cropOptions = [
    'Paddy (Rice)', 'Sugarcane', 'Cotton', 'Wheat', 
    'Maize (Corn)', 'Potato', 'Groundnut', 'Chilli', 
    'Onion', 'Mixed Vegetables'
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!cropType) newErrors.cropType = 'Please select a crop type.';
    
    const size = Number(landSize);
    if (!landSize) {
      newErrors.landSize = 'Land size is required.';
    } else if (isNaN(size) || size <= 0) {
      newErrors.landSize = 'Land size must be a positive number.';
    }

    const workers = Number(workersNeeded);
    if (!workersNeeded) {
      newErrors.workersNeeded = 'Number of workers is required.';
    } else if (isNaN(workers) || workers <= 0 || !Number.isInteger(workers)) {
      newErrors.workersNeeded = 'Workers needed must be a positive integer.';
    }

    if (!dateNeeded) {
      newErrors.dateNeeded = 'Hiring date is required.';
    } else {
      const selected = new Date(dateNeeded);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected < today) {
        newErrors.dateNeeded = 'Hiring date cannot be in the past.';
      }
    }

    if (!village.trim()) newErrors.village = 'Village name is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const success = await submitRequest({
      cropType,
      landSize: parseFloat(landSize),
      workersNeeded: parseInt(workersNeeded),
      dateNeeded,
      village,
      additionalNotes
    });

    if (success) {
      setFormSubmitted(true);
      // Clear form
      setCropType('');
      setLandSize('');
      setWorkersNeeded('');
      setDateNeeded('');
      setAdditionalNotes('');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Publish Labor Demand</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Broadcast your harvest labor requirements to nearby contractors, cooperatives, and available groups.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Form Column */}
        <div className="md:col-span-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          
          {formSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Sprout className="w-6 h-6 animate-bounce" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Labor Request Submitted!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Your labor request has been published to the exchange grid. Nearby labor groups and contractors will see this and can contact you.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-sm font-semibold rounded-xl hover:bg-slate-55 dark:hover:bg-slate-800 transition-colors"
                >
                  Create Another Request
                </button>
                <button
                  onClick={() => router.push('/dashboard/matches')}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-bold bg-emerald-650 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-colors"
                >
                  Find Labor Matches
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Crop Type Selection */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Crop Type
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Sprout className="h-4 w-4" />
                    </div>
                    <select
                      value={cropType}
                      onChange={(e) => {
                        setCropType(e.target.value);
                        if (errors.cropType) setErrors(prev => ({ ...prev, cropType: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.cropType ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <option value="">Select Crop Category</option>
                      {cropOptions.map((crop) => (
                        <option key={crop} value={crop}>{crop}</option>
                      ))}
                    </select>
                  </div>
                  {errors.cropType && <p className="mt-1 text-xs text-red-650">{errors.cropType}</p>}
                </div>

                {/* Land Size (Acres) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Land Size (Acres)
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <input
                      type="number"
                      step="0.1"
                      value={landSize}
                      onChange={(e) => {
                        setLandSize(e.target.value);
                        if (errors.landSize) setErrors(prev => ({ ...prev, landSize: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.landSize ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="e.g. 10"
                    />
                  </div>
                  {errors.landSize && <p className="mt-1 text-xs text-red-650">{errors.landSize}</p>}
                </div>

                {/* Workers Needed */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Workers Needed
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Users className="h-4 w-4" />
                    </div>
                    <input
                      type="number"
                      value={workersNeeded}
                      onChange={(e) => {
                        setWorkersNeeded(e.target.value);
                        if (errors.workersNeeded) setErrors(prev => ({ ...prev, workersNeeded: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.workersNeeded ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="e.g. 15"
                    />
                  </div>
                  {errors.workersNeeded && <p className="mt-1 text-xs text-red-650">{errors.workersNeeded}</p>}
                </div>

                {/* Date Needed */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Date Needed
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <input
                      type="date"
                      value={dateNeeded}
                      onChange={(e) => {
                        setDateNeeded(e.target.value);
                        if (errors.dateNeeded) setErrors(prev => ({ ...prev, dateNeeded: '' }));
                      }}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                        errors.dateNeeded ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                  </div>
                  {errors.dateNeeded && <p className="mt-1 text-xs text-red-650">{errors.dateNeeded}</p>}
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
                      placeholder="e.g. Ramapuram"
                    />
                  </div>
                  {errors.village && <p className="mt-1 text-xs text-red-650">{errors.village}</p>}
                </div>

                {/* Additional Notes */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Additional Notes (Optional)
                  </label>
                  <div className="mt-1.5 relative rounded-xl shadow-sm">
                    <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                      <FileText className="h-4 w-4" />
                    </div>
                    <textarea
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      rows={3}
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="e.g. Free lunch and water provided. Accommodation available if requested."
                    />
                  </div>
                </div>

              </div>

              {/* Submit Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Informative Side Banner Column */}
        <div className="md:col-span-4 space-y-6">
          
          <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 space-y-4">
            <h3 className="font-bold text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Maximize Match Probability
            </h3>
            <ul className="space-y-3 text-xs text-slate-650 dark:text-slate-350 leading-relaxed list-disc list-inside">
              <li>Choose the exact harvest category for accurate labor group routing.</li>
              <li>Setting dates at least **4 days in advance** increases contractor response rates by 68%.</li>
              <li>Explicitly state if lunch, accommodation, or transportation facilities are provided.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <HelpCircle className="w-5 h-5 text-slate-500" />
              Not sure how many workers you need?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Use our AI workforce estimator tool to get sizing details and recommended timeline suggestions.
            </p>
            <button
              onClick={() => router.push('/dashboard/prediction')}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center"
            >
              Go to AI Predictor <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
