import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cropType, landSize, season, harvestMonth } = body;

    if (!cropType || !landSize || !season || !harvestMonth) {
      return NextResponse.json(
        { success: false, message: 'All inputs (Crop, Land size, Season, and Harvest Month) are required.' },
        { status: 400 }
      );
    }

    const acres = Number(landSize);
    if (isNaN(acres) || acres <= 0) {
      return NextResponse.json(
        { success: false, message: 'Land size must be a valid positive number.' },
        { status: 400 }
      );
    }

    // AI labor prediction coefficient per crop type (laborers per acre)
    let coefficient = 1.2; // default
    const cropLower = cropType.toLowerCase();
    
    if (cropLower.includes('paddy') || cropLower.includes('rice')) {
      coefficient = 2.2; // Paddy transplantation/harvesting is labor-intensive
    } else if (cropLower.includes('sugar') || cropLower.includes('cane')) {
      coefficient = 1.8;
    } else if (cropLower.includes('cotton')) {
      coefficient = 1.5;
    } else if (cropLower.includes('wheat')) {
      coefficient = 1.0;
    } else if (cropLower.includes('potato') || cropLower.includes('vegetable')) {
      coefficient = 2.0;
    } else if (cropLower.includes('maize') || cropLower.includes('corn')) {
      coefficient = 1.1;
    }

    // Season scaling factor
    let seasonMultiplier = 1.0;
    if (season.toLowerCase() === 'kharif') {
      seasonMultiplier = 1.25; // Peak harvesting season
    } else if (season.toLowerCase() === 'rabi') {
      seasonMultiplier = 1.1;
    } else if (season.toLowerCase() === 'zaid' || season.toLowerCase() === 'summer') {
      seasonMultiplier = 0.85; // Dryer/smaller crops
    }

    // Calculate workforce numbers
    const baseWorkers = acres * coefficient * seasonMultiplier;
    const estimatedWorkers = Math.max(2, Math.round(baseWorkers));

    // Calculate labor demand level
    let demandLevel: 'Low' | 'Medium' | 'High' = 'Medium';
    if (estimatedWorkers < 10) {
      demandLevel = 'Low';
    } else if (estimatedWorkers > 25) {
      demandLevel = 'High';
    }

    // Predict recommended hiring date based on target harvest month
    const monthsMap: { [key: string]: string } = {
      'january': '01', 'february': '02', 'march': '03', 'april': '04',
      'may': '05', 'june': '06', 'july': '07', 'august': '08',
      'september': '09', 'october': '10', 'november': '11', 'december': '12'
    };
    const monthNum = monthsMap[harvestMonth.toLowerCase()] || '07';
    
    // Hiring is recommended 7 days before harvesting begins (around the 5th of that month)
    const recommendedDate = `2026-${monthNum}-05`;

    // Save prediction in simulated DB
    const savedPrediction = await mockDb.savePrediction({
      cropType,
      landSize: acres,
      season,
      harvestMonth,
      estimatedWorkers,
      recommendedDate,
      demandLevel
    });

    return NextResponse.json({
      success: true,
      message: 'AI labor demand prediction generated successfully!',
      prediction: savedPrediction
    });
  } catch (error) {
    console.error('POST /predict Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
