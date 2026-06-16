import express from 'express';
import Collection from '../models/Collection.js';

const router = express.Router();

// GET /api/collections (Fetch all collections)
router.get('/', async (req, res) => {
  try {
    const collections = await Collection.find({}).sort({ name: 1 });
    return res.json({ success: true, collections });
  } catch (error) {
    console.error('Fetch Collections API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
