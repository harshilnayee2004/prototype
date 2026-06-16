import express from 'express';
import Inquiry from '../models/Inquiry.js';
import Product from '../models/Product.js';
import ProductAnalytics from '../models/ProductAnalytics.js';
import InquiryAnalytics from '../models/InquiryAnalytics.js';
import User from '../models/User.js';
import { verifyToken } from '../utils/jwt.js';

const router = express.Router();

// Helper to determine weight range key for analytics aggregation
function getWeightRangeKey(weight) {
  if (weight <= 5) return '0-5g';
  if (weight <= 10) return '5-10g';
  if (weight <= 20) return '10-20g';
  if (weight <= 50) return '20-50g';
  return '50g+';
}

// POST /api/inquiries (Create inquiry and log in DB)
router.post('/', async (req, res) => {
  try {
    const { products, totalProductsCount, totalEstimatedWeight } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Products list is required' });
    }

    // Authenticate user
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    let userId = decoded?.id;

    // Fallback: If no JWT cookie is found, check if a Guest user already exists
    if (!userId) {
      const guest = await User.findOne({ email: 'guest@yashornaments.com' });
      userId = guest?._id;
    }

    // Extract headers for user agent logging
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const userAgentStr = req.headers['user-agent'] || 'Unknown';
    let device = 'Desktop';
    if (/mobile/i.test(userAgentStr)) device = 'Mobile';
    else if (/tablet/i.test(userAgentStr)) device = 'Tablet';
    
    let browser = 'Chrome';
    if (/firefox/i.test(userAgentStr)) browser = 'Firefox';
    else if (/safari/i.test(userAgentStr) && !/chrome/i.test(userAgentStr)) browser = 'Safari';

    if (!userId) {
      return res.status(400).json({ message: 'Could not resolve a user session or guest profile' });
    }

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

    // Increment Analytics asynchronously/synchronously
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

    return res.json({ success: true, inquiryId: inquiry._id });
  } catch (error) {
    console.error('Create Inquiry API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/inquiries (Admin api to list inquiries logs)
router.get('/', async (req, res) => {
  try {
    // Check Auth
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Unauthorized. Admin required' });
    }

    const inquiries = await Inquiry.find({})
      .populate('userId', 'name companyName email mobile city state')
      .sort({ createdAt: -1 });

    return res.json({ success: true, inquiries });
  } catch (error) {
    console.error('Fetch Inquiries API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
