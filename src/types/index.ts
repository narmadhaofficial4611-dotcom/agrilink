export interface Farmer {
  farmerId: string;
  name: string;
  phone: string;
  email: string;
  village: string;
  district: string;
  state: string;
}

export type RequestStatus = 'pending' | 'matched' | 'completed' | 'cancelled';

export interface LaborRequest {
  requestId: string;
  farmerId: string;
  cropType: string;
  landSize: number; // in Acres
  workersNeeded: number;
  dateNeeded: string; // ISO Date String YYYY-MM-DD
  status: RequestStatus;
  village: string; // Village of the request, defaults to Farmer's village
  additionalNotes?: string;
  createdAt?: string;
}

export interface LaborAvailability {
  availabilityId: string;
  farmerId: string; // ID of the provider (farmer / contractor / group)
  providerName: string; // Denormalized for quick frontend display
  workersAvailable: number;
  availableDate: string; // ISO Date String YYYY-MM-DD
  village: string;
  contactInfo: string; // Phone or alternative contact info
  createdAt?: string;
}

export interface Prediction {
  predictionId: string;
  cropType: string;
  landSize: number;
  estimatedWorkers: number;
  recommendedDate: string; // Recommended hiring date
  demandLevel: 'Low' | 'Medium' | 'High';
  season: string;
  harvestMonth: string;
  createdAt?: string;
}

export interface LaborMatch {
  matchId: string;
  requestId: string;
  availabilityId: string;
  farmerName: string; // Labor provider name
  village: string; // Labor provider village
  distance: number; // Simulated distance in km
  availableWorkers: number;
  contactNumber: string;
  matchedOn: string;
  cropType: string;
  dateNeeded: string;
}

export interface UserSession {
  farmerId: string;
  name: string;
  phone: string;
  email: string;
  village: string;
  district: string;
  state: string;
  token?: string;
}

export interface DashboardStats {
  activeRequests: number;
  availableWorkers: number;
  successfulMatches: number;
}
