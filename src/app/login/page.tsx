'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  Sprout, 
  ArrowRight,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function LoginPage() {
  const { login, isLoading, showToast, user } = useApp();
  const router = useRouter();

  // Input states
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // UI States
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Pre-fill phone if "Remember Me" was previously active
  useEffect(() => {
    const savedPhone = localStorage.getItem('agrilink_remembered_phone');
    if (savedPhone) {
      setPhone(savedPhone);
      setRememberMe(true);
    }
  }, []);

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');

    if (!validate()) return;

    try {
      const success = await login(phone, password);
      if (success) {
        // Handle Remember Me caching
        if (rememberMe) {
          localStorage.setItem('agrilink_remembered_phone', phone);
        } else {
          localStorage.removeItem('agrilink_remembered_phone');
        }
        router.push('/dashboard');
      }
    } catch (err) {
      const error = err as Error;
      setGeneralError(error.message || 'Authentication failed. Please try again.');
    }
  };

  const handleForgotPassword = () => {
    setShowForgotModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors relative">
      
      {/* Forgot Password Dialog Modal overlay */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowForgotModal(false)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
              <HelpCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold">Forgot Password Instructions</h3>
            </div>
            <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
              For security, AgriLink user identities are managed by **AWS Cognito User Pools**. 
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-850">
              Please contact your village block facilitator or call the toll-free helper line (1800-419-2026) to trigger a Cognito reset SMS link to your registered mobile number.
            </p>
            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2 bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-sm font-semibold rounded-xl hover:bg-slate-200 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 mb-4">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-emerald-600 dark:bg-emerald-500 text-white shadow-md">
            <Sprout className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            AgriLink
          </span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-slate-900 dark:text-white">
          Farmer Login
        </h2>
        <p className="mt-2 text-center text-sm text-slate-650 dark:text-slate-400">
          Access your digital labor exchange account
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white dark:bg-slate-900 py-8 px-6 shadow-xl rounded-2xl border border-slate-200/50 dark:border-slate-800/80 sm:px-10">
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {generalError && (
              <div className="p-4 bg-red-55/50 border border-red-200/80 rounded-xl text-red-805 text-sm flex items-start gap-2.5 dark:bg-red-950/20 dark:border-red-900/50 dark:text-red-300">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{generalError}</span>
              </div>
            )}

            {/* Phone Number Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Phone Number
              </label>
              <div className="mt-1 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="h-4 w-4" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                  }}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                    errors.phone ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  placeholder="Registered phone number"
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-650">{errors.phone}</p>}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Password
              </label>
              <div className="mt-1 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                  }}
                  className={`block w-full pl-10 pr-10 py-2.5 border rounded-xl text-sm bg-slate-50/50 dark:bg-slate-950/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                    errors.password ? 'border-red-300 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  placeholder="Enter account password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-450 hover:text-slate-650"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-650">{errors.password}</p>}
            </div>

            {/* Remember Me & Forgot Password controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded dark:bg-slate-950/30 dark:border-slate-800"
                />
                <label htmlFor="remember-me" className="ml-2 block text-xs font-semibold text-slate-700 dark:text-slate-300 select-none">
                  Remember Me
                </label>
              </div>

              <div className="text-xs">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="font-bold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* Submit button */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  'Login'
                )}
              </button>
            </div>

            <div className="text-center pt-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                New to AgriLink?{' '}
                <Link href="/register" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                  Create account
                </Link>
              </p>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}
