import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import CategoryPermission from '../../../lib/models/CategoryPermission';
import User from '../../../lib/models/User';
import Category from '../../../lib/models/Category';
import { verifyToken } from '../../../lib/jwt';
import { PermissionApprovalInputSchema, AccessRequestInputSchema } from '../../../lib/validation';

// List requests for admin panel (GET)
export async function GET(request) {
  try {
    await dbConnect();
    
    // Auth Check
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized. Admin required' }, { status: 403 });
    }

    const requests = await CategoryPermission.find({})
      .populate('userId', 'name companyName email mobile city state')
      .populate('categoryId', 'name slug isLocked')
      .sort({ requestedAt: -1 });

    return NextResponse.json({ success: true, requests });
  } catch (error) {
    console.error('Fetch Requests API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Create access request for users/guests (POST)
export async function POST(request) {
  try {
    await dbConnect();

    // Authenticate user
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    let userId = decoded?.id;

    if (!userId) {
      // Offline fallback / Guest email check
      const guest = await User.findOne({ email: 'guest@yashornaments.com' });
      userId = guest?._id;
    }

    const body = await request.json();
    const validation = AccessRequestInputSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid category parameters' }, { status: 400 });
    }

    const { categoryId } = validation.data;

    // Check if request already exists
    const existing = await CategoryPermission.findOne({ userId, categoryId });
    if (existing) {
      return NextResponse.json({ success: true, message: 'Request already exists', request: existing });
    }

    const accessReq = await CategoryPermission.create({
      userId,
      categoryId,
      approved: false, // Pending admin approval
      requestedAt: new Date(),
      updatedAt: new Date()
    });

    return NextResponse.json({ success: true, request: accessReq });
  } catch (error) {
    console.error('Create Request API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Approve / Reject access request (PUT)
export async function PUT(request) {
  try {
    await dbConnect();

    // Auth Check
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return NextResponse.json({ message: 'Forbidden. Admin privileges required' }, { status: 403 });
    }

    const body = await request.json();
    const validation = PermissionApprovalInputSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid payload values' }, { status: 400 });
    }

    const { userId, categoryId, approved } = validation.data;

    const permission = await CategoryPermission.findOneAndUpdate(
      { userId, categoryId },
      { approved, updatedAt: new Date() },
      { new: true, upsert: true } // If not found, create as approved
    );

    return NextResponse.json({ success: true, permission });
  } catch (error) {
    console.error('Approve Permission API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
