import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, village, district, state } = body;

    // Simple validation
    if (!name || !phone || !email || !village || !district || !state) {
      return NextResponse.json(
        { success: false, message: 'All registration fields are required.' },
        { status: 400 }
      );
    }

    // Check if farmer already registered (DynamoDB key constraint simulation)
    const existing = await mockDb.getFarmerByPhone(phone);
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'A farmer with this phone number is already registered.' },
        { status: 400 }
      );
    }

    // Create record in simulated DynamoDB Farmers Table
    const farmer = await mockDb.createFarmer({
      name,
      phone,
      email,
      village,
      district,
      state
    });

    return NextResponse.json({
      success: true,
      message: 'Registration completed successfully!',
      farmer
    });
  } catch (error) {
    console.error('Registration Route Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error occurred.' },
      { status: 500 }
    );
  }
}
