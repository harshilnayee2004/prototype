import express from 'express';
import Category from '../models/Category.js';
import { verifyToken } from '../utils/jwt.js';
import { CategoryLockInputSchema } from '../validation/validation.js';

const router = express.Router();

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    return res.json({ categories });
  } catch (error) {
    console.error('Fetch Categories API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/categories/lock (Lock or unlock a category)
router.post('/lock', async (req, res) => {
  try {
    // Auth Check
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'Admin') {
      return res.status(403).json({ message: 'Forbidden. Admin privileges required' });
    }

    const validation = CategoryLockInputSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: validation.error.errors[0]?.message || 'Invalid payload parameters' });
    }

    const { categoryId, isLocked } = validation.data;

    const category = await Category.findByIdAndUpdate(
      categoryId,
      { isLocked },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    return res.json({ success: true, category });
  } catch (error) {
    console.error('Lock Category API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
