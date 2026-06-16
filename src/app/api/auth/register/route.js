import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import User from '../../../../lib/models/User';
import { RegisterSchema } from '../../../../lib/validation';
import { signToken } from '../../../../lib/jwt';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    // Validate payload with Zod
    const validation = RegisterSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.errors[0]?.message || 'Invalid registration details';
      return NextResponse.json({ message: firstError }, { status: 400 });
    }

    const { name, companyName, email, password, mobile, city, state, gstNumber, businessType } = validation.data;

    // Check duplicate
    const exists = await User.findOne({ email });
    if (exists) {
      return NextResponse.json({ message: 'A user with this email already exists' }, { status: 400 });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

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

    const tracking = {
      ip,
      device,
      browser,
      country: 'India',
      city,
      state
    };

    // Create Dealer with role: Guest and status: Pending
    const user = await User.create({
      name,
      companyName,
      email,
      passwordHash,
      mobile,
      city,
      state,
      gstNumber,
      businessType,
      role: 'Guest',
      status: 'Pending',
      tracking,
      createdAt: new Date()
    });

    // Sign Token (Allows Guest to navigate catalog and request access right away)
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
    console.error('Registration API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
