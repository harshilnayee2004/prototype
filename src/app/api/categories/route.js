import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Category from '../../../lib/models/Category';

export async function GET() {
  try {
    await dbConnect();
    const categories = await Category.find({}).sort({ name: 1 });
    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Fetch Categories API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
