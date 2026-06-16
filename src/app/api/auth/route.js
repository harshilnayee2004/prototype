import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import User from '../../../lib/models/User';
import { verifyToken, signToken } from '../../../lib/jwt';

export async function GET(request) {
  try {
    await dbConnect();
    
    // Read JWT token from cookies
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ authenticated: false, message: 'No session' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ authenticated: false, message: 'Invalid session token' }, { status: 401 });
    }

    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user) {
      return NextResponse.json({ authenticated: false, message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch (error) {
    console.error('Session API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Allow dynamic role switching in B2B prototype
export async function POST(request) {
  try {
    await dbConnect();
    const { role } = await request.json();

    // Map default accounts
    let targetEmail = 'guest@yashornaments.com';
    if (role === 'Admin') targetEmail = 'admin@yashornaments.com';
    else if (role === 'Dealer') targetEmail = 'dealer@yashornaments.com';

    const user = await User.findOne({ email: targetEmail });
    if (!user) {
      // Fallback: create mock dynamic database user on-the-fly if missing
      return NextResponse.json({ message: 'Seeded account not found in DB.' }, { status: 404 });
    }

    const token = signToken({ id: user._id, email: user.email, role: user.role });
    const response = NextResponse.json({ success: true, user });
    
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    return response;
  } catch (error) {
    return NextResponse.json({ message: 'Dynamic role change error' }, { status: 500 });
  }
}
