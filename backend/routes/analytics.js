import express from 'express';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import Inquiry from '../models/Inquiry.js';
import CategoryPermission from '../models/CategoryPermission.js';
import ProductAnalytics from '../models/ProductAnalytics.js';
import InquiryAnalytics from '../models/InquiryAnalytics.js';
import { verifyToken } from '../utils/jwt.js';

const router = express.Router();

// GET /api/analytics (Fetch admin dashboard metrics)
router.get('/', async (req, res) => {
  try {
    // Check Auth
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Unauthorized. Admin required' });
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

    return res.json({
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
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/analytics (Log product view count dynamically)
router.post('/', async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId || typeof productId !== 'string' || !productId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Valid Product ID is required' });
    }

    // Upsert view counters
    const analytics = await ProductAnalytics.findOneAndUpdate(
      { productId },
      { $inc: { viewsCount: 1 }, $set: { lastViewedAt: new Date() } },
      { upsert: true, new: true }
    );

    return res.json({ success: true, analytics });
  } catch (error) {
    console.error('Log Product View API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
