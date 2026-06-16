import express from 'express';
import CategoryPermission from '../models/CategoryPermission.js';
import User from '../models/User.js';
import { verifyToken } from '../utils/jwt.js';
import { PermissionApprovalInputSchema, AccessRequestInputSchema } from '../validation/validation.js';

const router = express.Router();

// GET /api/requests (List requests for admin panel)
router.get('/', async (req, res) => {
  try {
    // Auth Check
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Unauthorized. Admin required' });
    }

    const requests = await CategoryPermission.find({})
      .populate('userId', 'name companyName email mobile city state')
      .populate('categoryId', 'name slug isLocked')
      .sort({ requestedAt: -1 });

    return res.json({ success: true, requests });
  } catch (error) {
    console.error('Fetch Requests API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/requests (Create access request for user/guest)
router.post('/', async (req, res) => {
  try {
    // Authenticate user
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    let userId = decoded?.id;

    if (!userId) {
      // Offline fallback / Guest email check
      const guest = await User.findOne({ email: 'guest@yashornaments.com' });
      userId = guest?._id;
    }

    const validation = AccessRequestInputSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: validation.error.errors[0]?.message || 'Invalid category parameters' });
    }

    const { categoryId } = validation.data;

    if (!userId) {
      return res.status(400).json({ message: 'Could not resolve a user session or guest profile' });
    }

    // Check if request already exists
    const existing = await CategoryPermission.findOne({ userId, categoryId });
    if (existing) {
      return res.json({ success: true, message: 'Request already exists', request: existing });
    }

    const accessReq = await CategoryPermission.create({
      userId,
      categoryId,
      approved: false, // Pending admin approval
      requestedAt: new Date(),
      updatedAt: new Date()
    });

    return res.json({ success: true, request: accessReq });
  } catch (error) {
    console.error('Create Request API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/requests (Approve / Reject access request)
router.put('/', async (req, res) => {
  try {
    // Auth Check
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Forbidden. Admin privileges required' });
    }

    const validation = PermissionApprovalInputSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: validation.error.errors[0]?.message || 'Invalid payload values' });
    }

    const { userId, categoryId, approved } = validation.data;

    const permission = await CategoryPermission.findOneAndUpdate(
      { userId, categoryId },
      { approved, updatedAt: new Date() },
      { new: true, upsert: true } // If not found, create it
    );

    return res.json({ success: true, permission });
  } catch (error) {
    console.error('Approve Permission API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
