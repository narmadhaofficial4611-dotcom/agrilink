'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { apiService } from '@/services/api';
import { 
  Brain, 
  Sprout, 
  TrendingUp, 
  Calendar, 
  Users, 
  HelpCircle, 
  AlertTriangle,
  ArrowRight,
  Gauge,
  Sparkles,
  MapPin
} from 'lucide-react';
import { Prediction } from '@/types';

export default function PredictionPage() {
  const { showToast, user } = useApp();

  // Inputs
  const [cropType, setCropType] = useState('');
  const [landSize, setLandSize] = useState('');
  const [season, setSeason] = useState('');
  const [harvestMonth, setHarvestMonth] = useState('');

  // Results State
  const [predictionResult, setPredictionResult] = useState<Omit<Prediction, 'predictionId'> | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);

  const cropOptions = [
    'Paddy (Rice)', 'Sugarcane', 'Cotton', 'Wheat', 
    'Maize (Corn)', 'Potato', 'Groundnut'
  ];

  const seasonsList = ['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)'];

  const monthsList = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cropType || !landSize || !season || !harvestMonth) {
      showToast('Please fill out all input fields to estimate labor.', 'error');
      return;
    }

    const acres = Number(landSize);
    if (isNaN(acres) || acres <= 0) {
      showToast('Land size must be a positive number.', 'error');
      return;
    }

    setIsPredicting(true);
    
    try {
      // Stripping parenthetical labels for backend compatibility
      const cleanedCrop = cropType.split(' (')[0];
      const cleanedSeason = season.split(' (')[0];

      const res = await apiService.predictLabor({
        cropType: cleanedCrop,
        landSize: acres,
        season: cleanedSeason,
        harvestMonth
      }, user?.token);

      if (res.success && res.prediction) {
        setPredictionResult(res.prediction);
        showToast('AI Workforce forecast generated!', 'success');
      } else {
        showToast(res.message || 'Failed to generate prediction.', 'error');
      }
    } catch (err) {
      showToast('Error connecting to prediction engine.', 'error');
    } finally {
      setIsPredicting(false);
    }
  };

  // Helper values for drawing SVG charts
  const getScarcityDialAngle = (level: string) => {
    if (level === 'Low') return -60; // deg
    if (level === 'Medium') return 0;
    return 60; // High
  };

  const getScarcityColor = (level: string) => {
    if (level === 'Low') return 'text-emerald-500 stroke-emerald-500';
    if (level === 'Medium') return 'text-amber-500 stroke-amber-500';
    return 'text-red-500 stroke-red-500';
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-emerald-600 dark:text-emerald-450 animate-pulse" />
            AI Labor Demand Forecast
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Predict harvest crew requirements and optimize hiring schedules using historical crop coefficients.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* INPUTS COLUMN */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-sm mb-4 text-slate-800 dark:text-slate-200">Prediction Parameters</h3>
          
          <form onSubmit={handlePredict} className="space-y-4">
            
            {/* Crop Select */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Crop Type
              </label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="mt-1.5 block w-full px-3 py-2 border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
              >
                <option value="">Select Crop Category</option>
                {cropOptions.map((crop) => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            {/* Land Size */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Land Size (Acres)
              </label>
              <input
                type="number"
                step="0.5"
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                className="mt-1.5 block w-full px-3 py-2 border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                placeholder="e.g. 15"
              />
            </div>

            {/* Season Select */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Season
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="mt-1.5 block w-full px-3 py-2 border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
              >
                <option value="">Select Season</option>
                {seasonsList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Month Select */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Harvest Month
              </label>
              <select
                value={harvestMonth}
                onChange={(e) => setHarvestMonth(e.target.value)}
                className="mt-1.5 block w-full px-3 py-2 border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
              >
                <option value="">Select Target Month</option>
                {monthsList.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isPredicting}
              className="w-full flex items-center justify-center gap-2 mt-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {isPredicting ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  Generate AI Forecast
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>

          </form>
        </div>

        {/* OUTPUTS / CHART COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          
          {predictionResult ? (
            /* Results Panel */
            <div className="space-y-6">
              
              {/* Summary Widgets Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Workers needed */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm relative overflow-hidden flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-650 dark:text-purple-400 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Estimated Workers</span>
                    <p className="text-xl font-extrabold text-slate-850 dark:text-white mt-0.5">{predictionResult.estimatedWorkers} Workers</p>
                  </div>
                </div>

                {/* Recommended Timeline */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm relative overflow-hidden flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hiring Starts By</span>
                    <p className="text-xs font-bold text-slate-850 dark:text-white mt-1">{predictionResult.recommendedDate}</p>
                  </div>
                </div>

                {/* Scarcity Level */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm relative overflow-hidden flex items-center gap-3.5">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                    predictionResult.demandLevel === 'Low' 
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-650' 
                      : predictionResult.demandLevel === 'Medium'
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-650'
                      : 'bg-red-100 dark:bg-red-950 text-red-650'
                  }`}>
                    <Gauge className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Labor Scarcity</span>
                    <p className="text-sm font-bold text-slate-850 dark:text-white mt-1">{predictionResult.demandLevel} Demand</p>
                  </div>
                </div>

              </div>

              {/* CHARTS CONTAINER CONTAINER */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Gauge Scarcity Dial Chart */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-between min-h-[300px]">
                  <h4 className="font-bold text-sm text-slate-700 dark:text-slate-350 self-start">Labor Scarcity Dial</h4>
                  
                  {/* Custom SVG Dial */}
                  <div className="relative h-32 w-52 mt-4 flex justify-center items-end">
                    <svg className="absolute overflow-visible w-full h-full" viewBox="0 0 100 50">
                      {/* Gray track */}
                      <path 
                        d="M 10 50 A 40 40 0 0 1 90 50" 
                        fill="none" 
                        stroke="#e2e8f0" 
                        strokeWidth="8" 
                        strokeLinecap="round" 
                        className="dark:stroke-slate-805"
                      />
                      
                      {/* Zones segments */}
                      {/* Green zone (Low) */}
                      <path d="M 10 50 A 40 40 0 0 1 36.8 26.8" fill="none" stroke="#10b981" strokeWidth="8" />
                      {/* Amber zone (Medium) */}
                      <path d="M 36.8 26.8 A 40 40 0 0 1 63.2 26.8" fill="none" stroke="#f59e0b" strokeWidth="8" />
                      {/* Red zone (High) */}
                      <path d="M 63.2 26.8 A 40 40 0 0 1 90 50" fill="none" stroke="#ef4444" strokeWidth="8" />

                      {/* Needle Indicator */}
                      <g 
                        transform={`translate(50, 50) rotate(${getScarcityDialAngle(predictionResult.demandLevel)})`}
                        className="transition-transform duration-700 ease-out origin-[50%_100%]"
                      >
                        <line x1="0" y1="0" x2="0" y2="-36" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" className="dark:stroke-slate-300" />
                        <circle cx="0" cy="0" r="5" fill="#475569" className="dark:fill-slate-300" />
                      </g>
                    </svg>
                  </div>

                  <div className="text-center space-y-1">
                    <p className={`text-lg font-extrabold capitalize ${getScarcityColor(predictionResult.demandLevel)}`}>
                      {predictionResult.demandLevel} Scarcity Risk
                    </p>
                    <p className="text-[10px] text-slate-500 leading-relaxed max-w-[220px]">
                      {predictionResult.demandLevel === 'High' 
                        ? 'High competition in nearby districts. We recommend contracting early.' 
                        : 'Manageable buffer levels. Standby squads available within 10km.'}
                    </p>
                  </div>
                </div>

                {/* Comparative labor chart */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between min-h-[300px]">
                  <h4 className="font-bold text-sm text-slate-700 dark:text-slate-355 self-start">Labor Intensity by Crop (Acre)</h4>
                  
                  {/* SVG Bar Chart */}
                  <div className="h-44 w-full flex items-end justify-around border-b border-slate-100 dark:border-slate-800 px-2 mt-4">
                    {/* Bar 1: Paddy */}
                    <div className="flex flex-col items-center w-8 space-y-2">
                      <div className="text-[10px] font-bold">2.2</div>
                      <div className={`w-full rounded-t-md bg-emerald-500 transition-all ${
                        predictionResult.cropType.toLowerCase() === 'paddy' ? 'ring-4 ring-emerald-300 dark:ring-emerald-950/40 h-28' : 'opacity-60 h-24'
                      }`} />
                      <span className="text-[10px] text-slate-500 font-semibold truncate max-w-full">Paddy</span>
                    </div>

                    {/* Bar 2: Sugarcane */}
                    <div className="flex flex-col items-center w-8 space-y-2">
                      <div className="text-[10px] font-bold">1.8</div>
                      <div className={`w-full rounded-t-md bg-teal-500 transition-all ${
                        predictionResult.cropType.toLowerCase() === 'sugarcane' ? 'ring-4 ring-teal-300 dark:ring-teal-950/40 h-24' : 'opacity-60 h-20'
                      }`} />
                      <span className="text-[10px] text-slate-500 font-semibold truncate max-w-full">Sugar</span>
                    </div>

                    {/* Bar 3: Cotton */}
                    <div className="flex flex-col items-center w-8 space-y-2">
                      <div className="text-[10px] font-bold">1.5</div>
                      <div className={`w-full rounded-t-md bg-purple-500 transition-all ${
                        predictionResult.cropType.toLowerCase() === 'cotton' ? 'ring-4 ring-purple-300 dark:ring-purple-950/40 h-20' : 'opacity-60 h-16'
                      }`} />
                      <span className="text-[10px] text-slate-500 font-semibold truncate max-w-full">Cotton</span>
                    </div>

                    {/* Bar 4: Wheat */}
                    <div className="flex flex-col items-center w-8 space-y-2">
                      <div className="text-[10px] font-bold">1.0</div>
                      <div className={`w-full rounded-t-md bg-amber-500 transition-all ${
                        predictionResult.cropType.toLowerCase() === 'wheat' ? 'ring-4 ring-amber-300 dark:ring-amber-950/40 h-14' : 'opacity-60 h-12'
                      }`} />
                      <span className="text-[10px] text-slate-500 font-semibold truncate max-w-full">Wheat</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-450 leading-relaxed italic text-center mt-2">
                    Chart visualizes comparative workers needed per acre for popular seasonal crops.
                  </p>
                </div>

              </div>

              {/* Scarcity notification banner */}
              {predictionResult.demandLevel === 'High' && (
                <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-2xl flex items-start gap-3 text-red-900 dark:text-red-300">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-bold">Labor Scarcity Alert!</p>
                    <p className="leading-relaxed">
                      Historical analysis shows crop overlapping in your sub-district for {harvestMonth}. Worker availability will drop below average. We recommend scheduling contracts immediately.
                    </p>
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Empty State display */
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center h-full flex flex-col justify-center items-center shadow-sm space-y-4">
              <div className="h-16 w-16 rounded-full bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400">
                <Brain className="w-8 h-8" />
              </div>
              <div className="space-y-1.5 max-w-sm">
                <h4 className="font-bold text-slate-850 dark:text-white">AI Prediction Results Pending</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Enter crop category, land acreage, season, and month parameters to calculate workforce sizes.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
