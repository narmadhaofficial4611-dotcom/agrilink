import { Farmer, LaborRequest, LaborAvailability, Prediction, LaborMatch, UserSession } from '../types';

const API_BASE = '/api';

// Safe helper to get standard fetch options
const getHeaders = (token?: string) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const apiService = {
  // Authentication & Registration
  async register(farmerData: Omit<Farmer, 'farmerId'> & { password?: string }): Promise<{ success: boolean; farmer?: Farmer; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(farmerData),
      });
      return await response.json();
    } catch (error) {
      console.error('Registration API Error:', error);
      return { success: false, message: 'Failed to connect to registration service. Please try again.' };
    }
  },

  async login(phone: string, password?: string): Promise<{ success: boolean; session?: UserSession; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ phone, password }),
      });
      return await response.json();
    } catch (error) {
      console.error('Login API Error:', error);
      return { success: false, message: 'Failed to connect to authentication service. Please try again.' };
    }
  },

  // Labor Request Endpoints
  async createLaborRequest(
    request: Omit<LaborRequest, 'requestId' | 'status'>,
    token?: string
  ): Promise<{ success: boolean; request?: LaborRequest; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/labor-request`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(request),
      });
      return await response.json();
    } catch (error) {
      console.error('Create Request API Error:', error);
      return { success: false, message: 'Failed to submit labor request.' };
    }
  },

  async getLaborRequests(farmerId?: string, token?: string): Promise<{ success: boolean; requests: LaborRequest[]; message?: string }> {
    try {
      const url = farmerId ? `${API_BASE}/labor-request?farmerId=${farmerId}` : `${API_BASE}/labor-request`;
      const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders(token),
      });
      return await response.json();
    } catch (error) {
      console.error('Get Requests API Error:', error);
      return { success: false, requests: [], message: 'Failed to fetch labor requests.' };
    }
  },

  // Labor Availability Endpoints
  async createLaborAvailability(
    availability: Omit<LaborAvailability, 'availabilityId'>,
    token?: string
  ): Promise<{ success: boolean; availability?: LaborAvailability; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/labor-availability`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(availability),
      });
      return await response.json();
    } catch (error) {
      console.error('Create Availability API Error:', error);
      return { success: false, message: 'Failed to submit labor availability.' };
    }
  },

  async getLaborAvailabilities(farmerId?: string, token?: string): Promise<{ success: boolean; availabilities: LaborAvailability[]; message?: string }> {
    try {
      const url = farmerId ? `${API_BASE}/labor-availability?farmerId=${farmerId}` : `${API_BASE}/labor-availability`;
      const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders(token),
      });
      return await response.json();
    } catch (error) {
      console.error('Get Availabilities API Error:', error);
      return { success: false, availabilities: [], message: 'Failed to fetch labor availabilities.' };
    }
  },

  // Labor Matching Endpoint
  async getMatches(farmerId: string, token?: string): Promise<{ success: boolean; matches: LaborMatch[]; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/matches?farmerId=${farmerId}`, {
        method: 'GET',
        headers: getHeaders(token),
      });
      return await response.json();
    } catch (error) {
      console.error('Get Matches API Error:', error);
      return { success: false, matches: [], message: 'Failed to fetch matches.' };
    }
  },

  // AI Labor Prediction Endpoint
  async predictLabor(
    params: { cropType: string; landSize: number; season: string; harvestMonth: string },
    token?: string
  ): Promise<{ success: boolean; prediction?: Omit<Prediction, 'predictionId'>; message?: string }> {
    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(params),
      });
      return await response.json();
    } catch (error) {
      console.error('Predict Labor API Error:', error);
      return { success: false, message: 'Failed to generate labor prediction.' };
    }
  },
};
