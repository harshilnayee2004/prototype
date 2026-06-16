import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import User from '../../../../lib/models/User';
import { signToken } from '../../../../lib/jwt';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    await dbConnect();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Capture User Agent, IP & headers for location tracking
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';
    const userAgentStr = request.headers.get('user-agent') || 'Unknown';
    
    // Simplistic User Agent parsing
    let device = 'Desktop';
    if (/mobile/i.test(userAgentStr)) device = 'Mobile';
    else if (/tablet/i.test(userAgentStr)) device = 'Tablet';
    
    let browser = 'Chrome';
    if (/firefox/i.test(userAgentStr)) browser = 'Firefox';
    else if (/safari/i.test(userAgentStr) && !/chrome/i.test(userAgentStr)) browser = 'Safari';
    else if (/edge/i.test(userAgentStr)) browser = 'Edge';

    // Mock Geo Lookup based on IP (since we are on local / private server)
    const geoMock = {
      country: 'India',
      state: user.state || 'Gujarat',
      city: user.city || 'Ahmedabad'
    };

    user.tracking = {
      ip,
      device,
      browser,
      ...geoMock
    };
    await user.save();

    // Sign Token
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
    console.error('Login API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
