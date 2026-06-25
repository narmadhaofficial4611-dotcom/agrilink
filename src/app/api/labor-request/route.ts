import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { farmerId, cropType, landSize, workersNeeded, dateNeeded, village, additionalNotes } = body;

    // Validation
    if (!farmerId || !cropType || !landSize || !workersNeeded || !dateNeeded || !village) {
      return NextResponse.json(
        { success: false, message: 'All fields (Crop, Land size, Workers needed, Date, and Village) are required.' },
        { status: 400 }
      );
    }

    const createdRequest = await mockDb.createLaborRequest({
      farmerId,
      cropType,
      landSize: Number(landSize),
      workersNeeded: Number(workersNeeded),
      dateNeeded,
      village,
      additionalNotes: additionalNotes || ''
    });

    return NextResponse.json({
      success: true,
      message: 'Labor request submitted successfully!',
      request: createdRequest
    });
  } catch (error) {
    console.error('POST /labor-request Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const farmerId = searchParams.get('farmerId') || undefined;

    const requests = await mockDb.getLaborRequests({ farmerId });

    return NextResponse.json({
      success: true,
      requests
    });
  } catch (error) {
    console.error('GET /labor-request Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
