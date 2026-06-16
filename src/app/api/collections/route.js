import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Collection from '../../../lib/models/Collection';

export async function GET() {
  try {
    await dbConnect();
    const collections = await Collection.find({}).sort({ name: 1 });
    return NextResponse.json({ collections });
  } catch (error) {
    console.error('Fetch Collections API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
