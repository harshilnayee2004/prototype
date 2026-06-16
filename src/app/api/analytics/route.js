import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import User from '../../../lib/models/User';
import Product from '../../../lib/models/Product';
import Category from '../../../lib/models/Category';
import Collection from '../../../lib/models/Collection';
import Inquiry from '../../../lib/models/Inquiry';
import CategoryPermission from '../../../lib/models/CategoryPermission';
import ProductAnalytics from '../../../lib/models/ProductAnalytics';
import InquiryAnalytics from '../../../lib/models/InquiryAnalytics';
import { verifyToken } from '../../../lib/jwt';

export async function GET(request) {
  try {
    await dbConnect();

    // Check Auth
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized. Admin required' }, { status: 403 });
    }

    // 1. Gather high level stats counts
    const totalProducts = await Product.countDocuments({});
    const totalCategories = await Category.countDocuments({});
    const totalCollections = await Collection.countDocuments({});
    const totalUsers = await User.countDocuments({});
    const totalInquiries = await Inquiry.countDocuments({});
    const totalAccessRequests = await CategoryPermission.countDocuments({});

    // 2. Fetch popular/trending products
    const trendingProducts = await ProductAnalytics.find({})
      .populate({
        path: 'productId',
        populate: { path: 'category' }
      })
      .sort({ viewsCount: -1, inquiryCount: -1 })
      .limit(10);

    // 3. Fetch Category/Subcategory inquiry stats
    const hotCategories = await InquiryAnalytics.find({})
      .populate('categoryId', 'name')
      .sort({ count: -1 })
      .limit(10);

    // 4. Fetch recent users connection lists
    const recentUsers = await User.find({})
      .select('-passwordHash')
      .sort({ createdAt: -1 })
      .limit(10);

    return NextResponse.json({
      success: true,
      stats: {
        totalProducts,
        totalCategories,
        totalCollections,
        totalUsers,
        totalInquiries,
        totalAccessRequests
      },
      trendingProducts,
      hotCategories,
      recentUsers
    });
  } catch (error) {
    console.error('Fetch Analytics API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Log product view count dynamically (POST)
export async function POST(request) {
  try {
    await dbConnect();
    const { productId } = await request.json();

    if (!productId || !productId.match(/^[0-9a-fA-F]{24}$/)) {
      return NextResponse.json({ message: 'Valid Product ID is required' }, { status: 400 });
    }

    // Upsert view counters
    const analytics = await ProductAnalytics.findOneAndUpdate(
      { productId },
      { $inc: { viewsCount: 1 }, $set: { lastViewedAt: new Date() } },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, analytics });
  } catch (error) {
    console.error('Log Product View API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
