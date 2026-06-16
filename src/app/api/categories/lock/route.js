import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db';
import Category from '../../../../lib/models/Category';
import User from '../../../../lib/models/User';
import { verifyToken } from '../../../../lib/jwt';
import { CategoryLockInputSchema } from '../../../../lib/validation';

export async function POST(request) {
  try {
    await dbConnect();
    
    // Auth Check
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ message: 'Unauthorized access' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'Admin') {
      return NextResponse.json({ message: 'Forbidden. Admin privileges required' }, { status: 403 });
    }

    const body = await request.json();
    const validation = CategoryLockInputSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid payload parameters' }, { status: 400 });
    }

    const { categoryId, isLocked } = validation.data;

    const category = await Category.findByIdAndUpdate(
      categoryId,
      { isLocked },
      { new: true }
    );

    if (!category) {
      return NextResponse.json({ message: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, category });
  } catch (error) {
    console.error('Lock Category API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
