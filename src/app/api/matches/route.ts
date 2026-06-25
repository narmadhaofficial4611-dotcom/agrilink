import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const farmerId = searchParams.get('farmerId');

    if (!farmerId) {
      return NextResponse.json(
        { success: false, message: 'Farmer ID is required to calculate matches.' },
        { status: 400 }
      );
    }

    const matches = await mockDb.getMatchesForFarmer(farmerId);

    return NextResponse.json({
      success: true,
      matches
    });
  } catch (error) {
    console.error('GET /matches Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
