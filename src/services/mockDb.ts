import { Farmer, LaborRequest, LaborAvailability, Prediction, LaborMatch } from '../types';

// In-Memory Database representing DynamoDB tables
const farmers: Farmer[] = [
  { farmerId: 'farmer_1', name: 'Rajendra Prasad', phone: '9876543210', email: 'rajendra@farmlink.com', village: 'Ramapuram', district: 'Chittoor', state: 'Andhra Pradesh' },
  { farmerId: 'farmer_2', name: 'Baldev Singh', phone: '9812345678', email: 'baldev@farmlink.com', village: 'Karnal Village', district: 'Karnal', state: 'Haryana' },
  { farmerId: 'farmer_3', name: 'Somesh Gowda', phone: '9448123456', email: 'somesh@farmlink.com', village: 'Mandya Village', district: 'Mandya', state: 'Karnataka' },
  { farmerId: 'farmer_4', name: 'Devendra Patel', phone: '9924012345', email: 'devendra@farmlink.com', village: 'Bardoli', district: 'Surat', state: 'Gujarat' },
];

const laborRequests: LaborRequest[] = [
  { requestId: 'req_1', farmerId: 'farmer_1', cropType: 'Paddy', landSize: 12, workersNeeded: 18, dateNeeded: '2026-07-02', status: 'pending', village: 'Ramapuram', additionalNotes: 'Need experienced paddy harvesters for immediate work.' },
  { requestId: 'req_2', farmerId: 'farmer_3', cropType: 'Sugarcane', landSize: 20, workersNeeded: 35, dateNeeded: '2026-07-05', status: 'pending', village: 'Mandya Village', additionalNotes: 'Transport will be provided from the village square.' },
  { requestId: 'req_3', farmerId: 'farmer_4', cropType: 'Cotton', landSize: 8, workersNeeded: 12, dateNeeded: '2026-07-10', status: 'pending', village: 'Bardoli', additionalNotes: 'Short duration harvesting. High daily wages paid.' }
];

const laborAvailabilities: LaborAvailability[] = [
  { availabilityId: 'avail_1', farmerId: 'farmer_2', providerName: 'Baldev Singh (Coop)', workersAvailable: 25, availableDate: '2026-07-01', village: 'Karnal Village', contactInfo: '9812345678' },
  { availabilityId: 'avail_2', farmerId: 'farmer_4', providerName: 'Devendra Patel Group', workersAvailable: 15, availableDate: '2026-07-04', village: 'Bardoli', contactInfo: '9924012345' },
  { availabilityId: 'avail_3', farmerId: 'farmer_1', providerName: 'Rajendra Prasad (Labor Leader)', workersAvailable: 10, availableDate: '2026-07-08', village: 'Ramapuram', contactInfo: '9876543210' }
];

const predictions: Prediction[] = [];

// Helper functions simulating DynamoDB client operations
export const mockDb = {
  // Farmers Table (Cognito and DB)
  async getFarmerById(farmerId: string): Promise<Farmer | undefined> {
    return farmers.find(f => f.farmerId === farmerId);
  },

  async getFarmerByPhone(phone: string): Promise<Farmer | undefined> {
    return farmers.find(f => f.phone === phone);
  },

  async createFarmer(farmer: Omit<Farmer, 'farmerId'>): Promise<Farmer> {
    const farmerId = `farmer_${Math.random().toString(36).substring(2, 9)}`;
    const newFarmer = { farmerId, ...farmer };
    farmers.push(newFarmer);
    return newFarmer;
  },

  async getAllFarmers(): Promise<Farmer[]> {
    return farmers;
  },

  // LaborRequests Table
  async getLaborRequests(filter?: { farmerId?: string }): Promise<LaborRequest[]> {
    if (filter?.farmerId) {
      return laborRequests.filter(r => r.farmerId === filter.farmerId);
    }
    return laborRequests;
  },

  async createLaborRequest(request: Omit<LaborRequest, 'requestId' | 'status'>): Promise<LaborRequest> {
    const requestId = `req_${Math.random().toString(36).substring(2, 9)}`;
    const newRequest: LaborRequest = {
      requestId,
      ...request,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    laborRequests.push(newRequest);
    return newRequest;
  },

  // LaborAvailability Table
  async getLaborAvailabilities(filter?: { farmerId?: string }): Promise<LaborAvailability[]> {
    if (filter?.farmerId) {
      return laborAvailabilities.filter(a => a.farmerId === filter.farmerId);
    }
    return laborAvailabilities;
  },

  async createLaborAvailability(availability: Omit<LaborAvailability, 'availabilityId'>): Promise<LaborAvailability> {
    const availabilityId = `avail_${Math.random().toString(36).substring(2, 9)}`;
    const newAvailability: LaborAvailability = {
      availabilityId,
      ...availability,
      createdAt: new Date().toISOString()
    };
    laborAvailabilities.push(newAvailability);
    return newAvailability;
  },

  // Matches Engine Simulation
  async getMatchesForFarmer(farmerId: string): Promise<LaborMatch[]> {
    const activeFarmer = farmers.find(f => f.farmerId === farmerId);
    if (!activeFarmer) return [];

    const matchesList: LaborMatch[] = [];

    // Let's find matches.
    // Rule:
    // If the active farmer has requests, we match them with OTHER farmers' availabilities.
    // If the active farmer has availabilities, we match them with OTHER farmers' requests.
    const myReqs = laborRequests.filter(r => r.farmerId === farmerId && r.status === 'pending');
    const myAvails = laborAvailabilities.filter(a => a.farmerId === farmerId);

    const otherReqs = laborRequests.filter(r => r.farmerId !== farmerId && r.status === 'pending');
    const otherAvails = laborAvailabilities.filter(a => a.farmerId !== farmerId);

    // Scenario A: Active Farmer needs labor. Let's find available workers near their village or matched crop/dates.
    myReqs.forEach(req => {
      otherAvails.forEach(avail => {
        // Calculate distance based on village similarity for mock purposes
        let distance = 3.5; // default close distance
        if (req.village.toLowerCase() !== avail.village.toLowerCase()) {
          // generate pseudo distance between 5km and 45km
          const charSum = req.village.length + avail.village.length;
          distance = 5 + (charSum % 40);
        }

        // Proximity matches inside 50km
        if (distance < 50) {
          // Check dates overlap (within 7 days)
          const reqDate = new Date(req.dateNeeded);
          const availDate = new Date(avail.availableDate);
          const diffTime = Math.abs(reqDate.getTime() - availDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays <= 7) {
            matchesList.push({
              matchId: `match_${req.requestId}_${avail.availabilityId}`,
              requestId: req.requestId,
              availabilityId: avail.availabilityId,
              farmerName: avail.providerName,
              village: avail.village,
              distance: parseFloat(distance.toFixed(1)),
              availableWorkers: avail.workersAvailable,
              contactNumber: avail.contactInfo,
              matchedOn: new Date().toISOString(),
              cropType: req.cropType,
              dateNeeded: req.dateNeeded
            });
          }
        }
      });
    });

    // Scenario B: Active Farmer offers labor. Let's find other farmers who need labor.
    myAvails.forEach(avail => {
      otherReqs.forEach(req => {
        let distance = 3.5;
        if (req.village.toLowerCase() !== avail.village.toLowerCase()) {
          const charSum = req.village.length + avail.village.length;
          distance = 5 + (charSum % 40);
        }

        if (distance < 50) {
          const reqDate = new Date(req.dateNeeded);
          const availDate = new Date(avail.availableDate);
          const diffTime = Math.abs(reqDate.getTime() - availDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays <= 7) {
            const reqFarmer = farmers.find(f => f.farmerId === req.farmerId);
            matchesList.push({
              matchId: `match_${req.requestId}_${avail.availabilityId}`,
              requestId: req.requestId,
              availabilityId: avail.availabilityId,
              farmerName: reqFarmer ? reqFarmer.name : 'Unknown Farmer',
              village: req.village,
              distance: parseFloat(distance.toFixed(1)),
              availableWorkers: avail.workersAvailable, // how many we can offer
              contactNumber: reqFarmer ? reqFarmer.phone : 'N/A',
              matchedOn: new Date().toISOString(),
              cropType: req.cropType,
              dateNeeded: req.dateNeeded
            });
          }
        }
      });
    });

    // Sort by distance (closest first)
    return matchesList.sort((a, b) => a.distance - b.distance);
  },

  // AI predictions caching / logs
  async savePrediction(prediction: Omit<Prediction, 'predictionId'>): Promise<Prediction> {
    const predictionId = `pred_${Math.random().toString(36).substring(2, 9)}`;
    const newPrediction: Prediction = {
      predictionId,
      ...prediction,
      createdAt: new Date().toISOString()
    };
    predictions.push(newPrediction);
    return newPrediction;
  }
};
