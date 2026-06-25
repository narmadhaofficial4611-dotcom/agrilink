'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sprout, 
  ArrowRight, 
  MapPin, 
  Brain, 
  Users, 
  CheckCircle, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Clock,
  Calendar,
  Layers
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LandingPage() {
  const { user } = useApp();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors flex flex-col">
      {/* 1. HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white shadow-md">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              AgriLink
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#problem" className="hover:text-emerald-650 dark:hover:text-emerald-400 transition-colors">The Challenge</a>
            <a href="#features" className="hover:text-emerald-650 dark:hover:text-emerald-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-emerald-650 dark:hover:text-emerald-400 transition-colors">How It Works</a>
            <a href="#benefits" className="hover:text-emerald-650 dark:hover:text-emerald-400 transition-colors">Benefits</a>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <Link 
                href="/dashboard" 
                className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-755 text-white transition-all shadow-lg shadow-emerald-600/20"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/register" 
                  className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-md hover:shadow-lg"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-emerald-50/40 via-white to-transparent dark:from-emerald-950/10 dark:via-slate-950 dark:to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-355 border border-emerald-100 dark:border-emerald-900/40">
                <CheckCircle className="w-3.5 h-3.5" />
                AI-Powered Farm Labor Exchange
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Connecting Farmers with Labor{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-accent-400">
                  When They Need It Most
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Tackle harvesting shortages and reduce crop loss. Instantly match crop cycles with available workforce pools within villages using smart geo-matching and predictive forecasting.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-650/10 hover:shadow-emerald-650/20 transform hover:-translate-y-0.5 transition-all"
                >
                  Get Started (Register)
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 transition-all"
                >
                  Farmer Login
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto lg:mx-0 border-t border-slate-200/50 dark:border-slate-800/50">
                <div>
                  <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">4,500+</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Farmers Connected</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">98%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Harvest Match Rate</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">12 Days</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Average Buffer Saved</p>
                </div>
              </div>
            </div>

            {/* Right Dashboard Mock Image Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full blur-3xl opacity-20 dark:opacity-10 scale-95" />
              
              {/* Floating widget simulator */}
              <div className="relative w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-6 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-bold">Live Labor Openings</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">Active matching</span>
                </div>
                
                <div className="mt-4 space-y-4">
                  {/* Item 1 */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 space-y-2 border border-slate-100 dark:border-slate-900">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">🌾 Paddy Harvest</span>
                      <span className="text-slate-500">2 km away</span>
                    </div>
                    <p className="text-sm font-bold">18 Workers Needed</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span>Ramapuram Village</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Starting Jul 2</span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 space-y-2 border border-slate-100 dark:border-slate-900">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-teal-600 dark:text-teal-400">🚜 Sugar Cane Pool</span>
                      <span className="text-slate-500">4.5 km away</span>
                    </div>
                    <p className="text-sm font-bold">25 Workers Available</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span>Karnal Village</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Available Jul 1</span>
                    </div>
                  </div>
                </div>

                {/* AI Predictive callout */}
                <div className="mt-4 flex gap-3 p-3 rounded-xl bg-emerald-600 text-white shadow-lg">
                  <Brain className="w-5 h-5 shrink-0 animate-pulse text-emerald-200" />
                  <div className="text-xs">
                    <p className="font-bold text-emerald-100">AI Demand Forecast</p>
                    <p className="mt-0.5">Expect high labor scarcity in Guntur starting mid-July.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT */}
      <section id="problem" className="py-20 bg-slate-100 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              The Harvest Labor Bottle-neck
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Agriculture is time-sensitive. Every day a harvest is delayed is a loss of yield and quality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-950/30 flex items-center justify-center text-red-650 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Harvest Season Labor Shortages</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                During peak season, farmers struggle to secure workers. Work forces are uncoordinated, leading to massive harvest backlogs and field decay.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-950/30 flex items-center justify-center text-red-650 dark:text-red-400">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Loss of Perishables</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Delays of even 48 hours for crops like tomatoes, sugarcane, or paddy reduce crop quality, leading to poor wholesale prices or complete wastage.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-950/30 flex items-center justify-center text-red-650 dark:text-red-400">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Fragmented Local Agents</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Farmers rely on word-of-mouth contractors who charge high commission markups, skewing the pay structure and ignoring closest labor pools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURES */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Smart Features Tailored for Agriculture
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Bridging the gap between crop harvest calendars and local agricultural workforce.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {/* Feature 1 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">Location Proximity Matching</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Connect with labor pools from your immediate and neighboring villages. Sort matches by distance (in km) to save transit costs.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">AI Labor Scarcity Predictor</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Input land size and crop type. Our system estimates labor size needed and alerts you to surrounding labor scarcity flags.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">Direct Exchange Exchange</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Skip the middlemen markup. View contractor name, contact number, village location, and directly call them to finalize wages.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">Verified Local Leaders</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Connect safely with agricultural cooperatives, registered group leaders, and nearby farming families with reliable track records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-slate-100 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Simple 4-Step Connection
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Get matched and coordinate harvesting in a few clicks.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 relative">
            
            {/* Step 1 */}
            <div className="relative text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                1
              </div>
              <h3 className="font-bold text-lg">Create Profile</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Register as a farmer or labor provider with your state, district, and village coordinates.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                2
              </div>
              <h3 className="font-bold text-lg">Post Demand / Supply</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Submit labor requirements specifying dates and crops, or offer available workers.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                3
              </div>
              <h3 className="font-bold text-lg">Instant Proximity Match</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Our algorithm processes distance, crop cycles, and schedules, returning direct matches.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                4
              </div>
              <h3 className="font-bold text-lg">Direct Call & Harvest</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Contact matching farmers or group leaders directly. Finalize details and begin harvesting.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. BENEFITS */}
      <section id="benefits" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left benefit bullet columns */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Empowering Rural Agricultural Communities
              </h2>
              <p className="text-slate-650 dark:text-slate-350">
                AgriLink provides a scalable network that supports agricultural labor security, ensuring crop safety and financial growth for villages.
              </p>

              <div className="space-y-4">
                {/* Benefit 1 */}
                <div className="flex gap-4 items-start">
                  <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-450 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-base">Reduce Crop Losses</h4>
                    <p className="text-sm text-slate-550 dark:text-slate-400 mt-0.5">
                      Get harvest workers precisely at peak maturity levels. Prevent weather-related spoilage.
                    </p>
                  </div>
                </div>

                {/* Benefit 2 */}
                <div className="flex gap-4 items-start">
                  <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-450 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-base">Optimize Harvest Budgets</h4>
                    <p className="text-sm text-slate-550 dark:text-slate-400 mt-0.5">
                      Direct peer-to-peer exchanges clear contractor commissions, leaving more earnings for workers and farmers.
                    </p>
                  </div>
                </div>

                {/* Benefit 3 */}
                <div className="flex gap-4 items-start">
                  <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-450 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-base">Cooperative Village Pools</h4>
                    <p className="text-sm text-slate-550 dark:text-slate-400 mt-0.5">
                      Share idle machinery and workforce pools during staggered crop schedules.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side graphical statistics summary */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/50 dark:border-emerald-900/30">
              <h3 className="font-bold text-lg mb-4 text-emerald-800 dark:text-emerald-300">Predictive Harvest Impact</h3>
              
              <div className="space-y-4">
                {/* Metric 1 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Labor Matching Efficiency</span>
                    <span className="text-emerald-700 dark:text-emerald-400">+87% Increase</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[87%]" />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Crop Decay Reduction</span>
                    <span className="text-emerald-700 dark:text-emerald-400">-40% Spoilage</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full w-[40%]" />
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Average Daily Wage Uplift</span>
                    <span className="text-emerald-700 dark:text-emerald-400">+18% Earnings</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full w-[72%]" />
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900/40 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-600 animate-bounce shrink-0" />
                <span>Aggregated data from 12 pilot agricultural districts shows significant reduction in cooperative delays.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION (CTA) */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Secure Your Next Harvest?
          </h2>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto">
            Join the digital farm labor exchange. Register your fields, predict demand, and connect with workers instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-base font-bold bg-white text-emerald-800 hover:bg-slate-100 transition-all shadow-xl"
            >
              Sign Up Now
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-base font-bold border border-emerald-400/50 bg-emerald-700/50 text-white hover:bg-emerald-700 transition-all"
            >
              Access Account
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white">
                <Sprout className="w-6 h-6 text-emerald-500" />
                <span className="text-lg font-bold tracking-wider">AgriLink</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Connects farmers with available labor resources when crop maturity cycles clash, reducing food loss and promoting rural prosperity.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-bold text-white mb-4">Platform</h4>
              <ul className="text-xs space-y-2.5">
                <li><Link href="/register" className="hover:text-white transition-colors">Farmer Registration</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Farmer Login</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Labor Exchange Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Resources</h4>
              <ul className="text-xs space-y-2.5">
                <li><a href="#" className="hover:text-white transition-colors">Crop Harvesting Calendars</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Labor Pricing Standards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Developer API docs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Contact Support</h4>
              <p className="text-xs text-slate-500 mb-2">Have questions? Reach out to our village facilitators.</p>
              <p className="text-xs text-white font-semibold">support@agrilink.in</p>
              <p className="text-xs text-slate-500 mt-1">1800-419-2026 (Toll Free)</p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} AgriLink Labor Exchange Systems. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
