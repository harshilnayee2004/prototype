import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Inquiry from '../../../lib/models/Inquiry';
import Product from '../../../lib/models/Product';
import ProductAnalytics from '../../../lib/models/ProductAnalytics';
import InquiryAnalytics from '../../../lib/models/InquiryAnalytics';
import User from '../../../lib/models/User';
import { verifyToken } from '../../../lib/jwt';

// Helper to determine weight range key for analytics aggregation
function getWeightRangeKey(weight) {
  if (weight <= 5) return '0-5g';
  if (weight <= 10) return '5-10g';
  if (weight <= 20) return '10-20g';
  if (weight <= 50) return '20-50g';
  return '50g+';
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { products, totalProductsCount, totalEstimatedWeight } = body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return NextResponse.json({ message: 'Products list is required' }, { status: 400 });
    }

    // Authenticate user
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    let userId = decoded?.id;

    // Fallback: If no JWT cookie is found, check if a Guest user already exists, or assign default guest
    if (!userId) {
      const guest = await User.findOne({ email: 'guest@yashornaments.com' });
      userId = guest?._id;
    }

    // Extract headers for user agent logging
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';
    const userAgentStr = request.headers.get('user-agent') || 'Unknown';
    let device = 'Desktop';
    if (/mobile/i.test(userAgentStr)) device = 'Mobile';
    else if (/tablet/i.test(userAgentStr)) device = 'Tablet';
    
    let browser = 'Chrome';
    if (/firefox/i.test(userAgentStr)) browser = 'Firefox';
    else if (/safari/i.test(userAgentStr) && !/chrome/i.test(userAgentStr)) browser = 'Safari';

    // Create the Inquiry in MongoDB
    const inquiry = await Inquiry.create({
      userId,
      products,
      totalProductsCount,
      totalEstimatedWeight,
      whatsappSent: true,
      tracking: {
        ip,
        device,
        browser
      },
      createdAt: new Date()
    });

    // Increment Analytics
    for (const item of products) {
      // 1. Update Product specific Analytics
      const prod = await Product.findOne({ sku: item.sku });
      if (prod) {
        await ProductAnalytics.findOneAndUpdate(
          { productId: prod._id },
          { $inc: { inquiryCount: 1 }, $set: { lastViewedAt: new Date() } },
          { upsert: true, new: true }
        );

        // 2. Update Category / Weight Range Inquiry Analytics
        const weightRange = getWeightRangeKey(prod.weight);
        await InquiryAnalytics.findOneAndUpdate(
          { 
            categoryId: prod.category, 
            subcategory: prod.subcategory, 
            weightRange 
          },
          { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
          { upsert: true, new: true }
        );
      }
    }

    return NextResponse.json({ success: true, inquiryId: inquiry._id });
  } catch (error) {
    console.error('Create Inquiry API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Admin API to fetch inquiries logs
export async function GET(request) {
  try {
    await dbConnect();

    // Check Auth
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const inquiries = await Inquiry.find({})
      .populate('userId', 'name companyName email mobile city state')
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, inquiries });
  } catch (error) {
    console.error('Fetch Inquiries API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
