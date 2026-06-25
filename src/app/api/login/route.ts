import { NextResponse } from 'next/server';
import { mockDb } from '@/services/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, password } = body;

    if (!phone) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required.' },
        { status: 400 }
      );
    }

    // Lookup farmer in simulated DynamoDB table
    const farmer = await mockDb.getFarmerByPhone(phone);
    if (!farmer) {
      return NextResponse.json(
        { success: false, message: 'No farmer found with this phone number. Please register first.' },
        { status: 404 }
      );
    }

    // In a real environment, Cognito handles password verification.
    // For our hackathon demo, we accept any password or verify standard length.
    if (password && password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    // Generate mock Cognito JWT session token
    const token = `jwt_session_token_aws_cognito_${farmer.farmerId}_${Date.now().toString(36)}`;

    return NextResponse.json({
      success: true,
      message: 'Login successful!',
      session: {
        farmerId: farmer.farmerId,
        name: farmer.name,
        phone: farmer.phone,
        email: farmer.email,
        village: farmer.village,
        district: farmer.district,
        state: farmer.state,
        token
      }
    });
  } catch (error) {
    console.error('Login Route Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error occurred.' },
      { status: 500 }
    );
  }
}
