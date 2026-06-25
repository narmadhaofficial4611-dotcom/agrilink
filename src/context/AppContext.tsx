'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Farmer, LaborRequest, LaborAvailability, LaborMatch, UserSession, DashboardStats } from '../types';
import { apiService } from '../services/api';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface AppContextType {
  user: UserSession | null;
  isLoading: boolean;
  toasts: ToastMessage[];
  theme: 'light' | 'dark';
  stats: DashboardStats;
  myRequests: LaborRequest[];
  myAvailabilities: LaborAvailability[];
  matches: LaborMatch[];
  allRequests: LaborRequest[];
  allAvailabilities: LaborAvailability[];
  showToast: (message: string, type?: ToastType) => void;
  hideToast: (id: string) => void;
  toggleTheme: () => void;
  login: (phone: string, password?: string) => Promise<boolean>;
  logout: () => void;
  register: (farmerData: Omit<Farmer, 'farmerId'> & { password?: string }) => Promise<boolean>;
  submitRequest: (request: Omit<LaborRequest, 'requestId' | 'farmerId' | 'status'>) => Promise<boolean>;
  submitAvailability: (availability: Omit<LaborAvailability, 'availabilityId' | 'farmerId' | 'providerName'>) => Promise<boolean>;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_MOCK_FARMERS: Farmer[] = [
  { farmerId: 'farmer_1', name: 'Rajendra Prasad', phone: '9876543210', email: 'rajendra@farmlink.com', village: 'Ramapuram', district: 'Chittoor', state: 'Andhra Pradesh' },
  { farmerId: 'farmer_2', name: 'Baldev Singh', phone: '9812345678', email: 'baldev@farmlink.com', village: 'Karnal Village', district: 'Karnal', state: 'Haryana' },
  { farmerId: 'farmer_3', name: 'Somesh Gowda', phone: '9448123456', email: 'somesh@farmlink.com', village: 'Mandya Village', district: 'Mandya', state: 'Karnataka' },
  { farmerId: 'farmer_4', name: 'Devendra Patel', phone: '9924012345', email: 'devendra@farmlink.com', village: 'Bardoli', district: 'Surat', state: 'Gujarat' },
];

const DEFAULT_MOCK_REQUESTS: LaborRequest[] = [
  { requestId: 'req_1', farmerId: 'farmer_1', cropType: 'Paddy', landSize: 12, workersNeeded: 18, dateNeeded: '2026-07-02', status: 'pending', village: 'Ramapuram', additionalNotes: 'Need experienced paddy harvesters for immediate work.' },
  { requestId: 'req_2', farmerId: 'farmer_3', cropType: 'Sugarcane', landSize: 20, workersNeeded: 35, dateNeeded: '2026-07-05', status: 'pending', village: 'Mandya Village', additionalNotes: 'Transport will be provided from the village square.' },
  { requestId: 'req_3', farmerId: 'farmer_4', cropType: 'Cotton', landSize: 8, workersNeeded: 12, dateNeeded: '2026-07-10', status: 'pending', village: 'Bardoli', additionalNotes: 'Short duration harvesting. High daily wages paid.' }
];

const DEFAULT_MOCK_AVAILABILITIES: LaborAvailability[] = [
  { availabilityId: 'avail_1', farmerId: 'farmer_2', providerName: 'Baldev Singh (Coop)', workersAvailable: 25, availableDate: '2026-07-01', village: 'Karnal Village', contactInfo: '9812345678' },
  { availabilityId: 'avail_2', farmerId: 'farmer_4', providerName: 'Devendra Patel Group', workersAvailable: 15, availableDate: '2026-07-04', village: 'Bardoli', contactInfo: '9924012345' },
  { availabilityId: 'avail_3', farmerId: 'farmer_1', providerName: 'Rajendra Prasad (Labor Leader)', workersAvailable: 10, availableDate: '2026-07-08', village: 'Ramapuram', contactInfo: '9876543210' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Core Data Lists
  const [myRequests, setMyRequests] = useState<LaborRequest[]>([]);
  const [myAvailabilities, setMyAvailabilities] = useState<LaborAvailability[]>([]);
  const [matches, setMatches] = useState<LaborMatch[]>([]);
  
  // All system data for dashboard lists
  const [allRequests, setAllRequests] = useState<LaborRequest[]>([]);
  const [allAvailabilities, setAllAvailabilities] = useState<LaborAvailability[]>([]);

  // Statistics
  const [stats, setStats] = useState<DashboardStats>({
    activeRequests: 0,
    availableWorkers: 0,
    successfulMatches: 0,
  });

  // Hydrate theme and user session from LocalStorage
  useEffect(() => {
    // 1. Initialize Mock DB in localStorage if empty
    if (!localStorage.getItem('agrilink_farmers')) {
      localStorage.setItem('agrilink_farmers', JSON.stringify(DEFAULT_MOCK_FARMERS));
    }
    if (!localStorage.getItem('agrilink_requests')) {
      localStorage.setItem('agrilink_requests', JSON.stringify(DEFAULT_MOCK_REQUESTS));
    }
    if (!localStorage.getItem('agrilink_availabilities')) {
      localStorage.setItem('agrilink_availabilities', JSON.stringify(DEFAULT_MOCK_AVAILABILITIES));
    }

    // 2. Hydrate theme
    const savedTheme = localStorage.getItem('agrilink_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', prefersDark);
    }

    // 3. Hydrate User Session
    const savedSession = localStorage.getItem('agrilink_session');
    if (savedSession) {
      const parsedSession = JSON.parse(savedSession);
      setUser(parsedSession);
      showToast(`Welcome back, ${parsedSession.name}!`, 'info');
    }

    setIsLoading(false);
  }, []);

  // Update lists and statistics whenever user changes
  useEffect(() => {
    if (user) {
      refreshData();
    } else {
      setMyRequests([]);
      setMyAvailabilities([]);
      setMatches([]);
    }
  }, [user]);

  const showToast = (message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      hideToast(id);
    }, 4000);
  };

  const hideToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('agrilink_theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    showToast(`Switched to ${nextTheme} mode`, 'info');
  };

  const refreshData = async () => {
    if (!user) return;
    try {
      // Direct call simulation via apiService (which hits our api routes)
      const reqRes = await apiService.getLaborRequests(user.farmerId);
      const availRes = await apiService.getLaborAvailabilities(user.farmerId);
      const matchRes = await apiService.getMatches(user.farmerId);

      // System-wide data
      const allReqsRes = await apiService.getLaborRequests();
      const allAvailsRes = await apiService.getLaborAvailabilities();

      if (reqRes.success) setMyRequests(reqRes.requests);
      if (availRes.success) setMyAvailabilities(availRes.availabilities);
      if (matchRes.success) setMatches(matchRes.matches);
      
      if (allReqsRes.success) setAllRequests(allReqsRes.requests);
      if (allAvailsRes.success) setAllAvailabilities(allAvailsRes.availabilities);

      // Calculate stats based on active database lists
      const localReqs: LaborRequest[] = JSON.parse(localStorage.getItem('agrilink_requests') || '[]');
      const localAvails: LaborAvailability[] = JSON.parse(localStorage.getItem('agrilink_availabilities') || '[]');
      
      const activeRequestsCount = localReqs.filter(r => r.status === 'pending').length;
      const totalWorkersCount = localAvails.reduce((sum, av) => sum + av.workersAvailable, 0);
      
      // Matches simulation logic count
      const activeMatchesCount = Math.min(activeRequestsCount, Math.round(totalWorkersCount / 10)) + 3;

      setStats({
        activeRequests: activeRequestsCount,
        availableWorkers: totalWorkersCount,
        successfulMatches: activeMatchesCount
      });
    } catch (err) {
      console.error('Error refreshing app data:', err);
    }
  };

  const login = async (phone: string, password?: string): Promise<boolean> => {
    setIsLoading(true);
    const result = await apiService.login(phone, password);
    setIsLoading(false);

    if (result.success && result.session) {
      setUser(result.session);
      localStorage.setItem('agrilink_session', JSON.stringify(result.session));
      showToast(`Logged in successfully as ${result.session.name}!`, 'success');
      return true;
    } else {
      showToast(result.message || 'Login failed. Please check credentials.', 'error');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('agrilink_session');
    showToast('Logged out successfully', 'info');
  };

  const register = async (farmerData: Omit<Farmer, 'farmerId'> & { password?: string }): Promise<boolean> => {
    setIsLoading(true);
    const result = await apiService.register(farmerData);
    setIsLoading(false);

    if (result.success && result.farmer) {
      showToast('Registration successful! Please login.', 'success');
      return true;
    } else {
      showToast(result.message || 'Registration failed.', 'error');
      return false;
    }
  };

  const submitRequest = async (request: Omit<LaborRequest, 'requestId' | 'farmerId' | 'status'>): Promise<boolean> => {
    if (!user) {
      showToast('You must be logged in to submit a request.', 'error');
      return false;
    }

    setIsLoading(true);
    const result = await apiService.createLaborRequest({
      ...request,
      farmerId: user.farmerId,
    }, user.token);
    setIsLoading(false);

    if (result.success) {
      showToast('Labor request published successfully!', 'success');
      await refreshData();
      return true;
    } else {
      showToast(result.message || 'Failed to submit request.', 'error');
      return false;
    }
  };

  const submitAvailability = async (availability: Omit<LaborAvailability, 'availabilityId' | 'farmerId' | 'providerName'>): Promise<boolean> => {
    if (!user) {
      showToast('You must be logged in to offer labor.', 'error');
      return false;
    }

    setIsLoading(true);
    const result = await apiService.createLaborAvailability({
      ...availability,
      farmerId: user.farmerId,
      providerName: user.name
    }, user.token);
    setIsLoading(false);

    if (result.success) {
      showToast('Labor availability published successfully!', 'success');
      await refreshData();
      return true;
    } else {
      showToast(result.message || 'Failed to publish availability.', 'error');
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoading,
        toasts,
        theme,
        stats,
        myRequests,
        myAvailabilities,
        matches,
        allRequests,
        allAvailabilities,
        showToast,
        hideToast,
        toggleTheme,
        login,
        logout,
        register,
        submitRequest,
        submitAvailability,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
