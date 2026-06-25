import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { farmerId, providerName, workersAvailable, availableDate, village, contactInfo } = body;

    // Validation
    if (!farmerId || !providerName || !workersAvailable || !availableDate || !village || !contactInfo) {
      return NextResponse.json(
        { success: false, message: 'All fields (Workers available, Date, Village, and Contact) are required.' },
        { status: 400 }
      );
    }

    const createdAvailability = await mockDb.createLaborAvailability({
      farmerId,
      providerName,
      workersAvailable: Number(workersAvailable),
      availableDate,
      village,
      contactInfo
    });

    return NextResponse.json({
      success: true,
      message: 'Labor availability published successfully!',
      availability: createdAvailability
    });
  } catch (error) {
    console.error('POST /labor-availability Error:', error);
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

    const availabilities = await mockDb.getLaborAvailabilities({ farmerId });

    return NextResponse.json({
      success: true,
      availabilities
    });
  } catch (error) {
    console.error('GET /labor-availability Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
