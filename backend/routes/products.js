import express from 'express';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import CategoryPermission from '../models/CategoryPermission.js';
import { verifyToken } from '../utils/jwt.js';

const router = express.Router();

// Helper to check user permission for locked categories
async function hasPermission(userId, categoryId) {
  if (!userId) return false;
  const permission = await CategoryPermission.findOne({
    userId,
    categoryId,
    approved: true
  });
  return !!permission;
}

// GET /api/products (List products with filters)
router.get('/', async (req, res) => {
  try {
    const {
      search,
      category,
      subcategory,
      collection,
      metal,
      purity,
      stone,
      weight,
      gender,
      new: isNew,
      featured: isFeatured,
      sort
    } = req.query;

    // Read Auth token to check category locks
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    const userId = decoded?.id;
    const userRole = decoded?.role;

    const query = {};

    // 1. Text Search / Product Code Search
    if (search && typeof search === 'string') {
      const trimmedSearch = search.trim();
      if (trimmedSearch) {
        query.$or = [
          { sku: { $regex: trimmedSearch, $options: 'i' } },
          { name: { $regex: trimmedSearch, $options: 'i' } },
          { subcategory: { $regex: trimmedSearch, $options: 'i' } }
        ];
      }
    }

    // 2. Category / Subcategory Filters
    if (category && category !== 'all') {
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        query.category = cat._id;
      } else {
        // If category is provided but doesn't exist, return empty array
        return res.json({ success: true, products: [] });
      }
    }

    if (subcategory && subcategory !== 'all') {
      query.subcategory = subcategory;
    }

    // 3. Collection Filters
    if (collection && collection !== 'all') {
      const col = await Collection.findOne({ slug: collection });
      if (col) {
        query.collectionRef = col._id;
      } else {
        // If collection is provided but doesn't exist, return empty array
        return res.json({ success: true, products: [] });
      }
    }

    // 4. Metal Type Filters
    if (metal && metal !== 'all') {
      query.metalType = metal;
    }

    // 5. Purity Filters
    if (purity && purity !== 'all') {
      query.purity = purity;
    }

    // 6. Stone Filters
    if (stone && stone !== 'all') {
      query.stones = stone;
    }

    // 7. Weight Filters
    if (weight && weight !== 'all') {
      if (weight === '0-5g') {
        query.weight = { $gte: 0, $lte: 5 };
      } else if (weight === '5-10g') {
        query.weight = { $gt: 5, $lte: 10 };
      } else if (weight === '10-20g') {
        query.weight = { $gt: 10, $lte: 20 };
      } else if (weight === '20-50g') {
        query.weight = { $gt: 20, $lte: 50 }; // Fixed bug (was 5 in original)
      } else if (weight === '50g+') {
        query.weight = { $gt: 50 };
      }
    }

    // 8. Gender Filters (Derived from subcategory/name matching)
    if (gender && gender !== 'all') {
      if (gender === 'Men') {
        query.$or = [
          { name: { $regex: "Men's|Men", $options: 'i' } },
          { subcategory: { $regex: "Men's|Men", $options: 'i' } }
        ];
      } else if (gender === 'Kids') {
        query.$or = [
          { name: { $regex: "Kids|Kid|Nazariya", $options: 'i' } },
          { subcategory: { $regex: "Kids|Kid|Nazariya", $options: 'i' } }
        ];
      } else if (gender === 'Women') {
        query.subcategory = { $not: { $regex: "Men's|Men|Kids|Kid|Nazariya", $options: 'i' } };
      } else if (gender === 'Unisex') {
        query.$or = [
          { name: { $regex: "Unisex", $options: 'i' } },
          { subcategory: { $regex: "Unisex", $options: 'i' } }
        ];
      }
    }

    // 9. New Arrival / Featured Filters
    if (isNew === 'true') {
      query.isNewArrival = true;
    }

    if (isFeatured === 'true') {
      query.isFeatured = true;
    }

    // Sorting
    let sortObj = { createdAt: -1 };
    if (sort === 'weight-asc') {
      sortObj = { weight: 1 };
    } else if (sort === 'weight-desc') {
      sortObj = { weight: -1 };
    } else if (sort === 'featured') {
      sortObj = { isFeatured: -1, createdAt: -1 };
    }

    // Fetch products
    const products = await Product.find(query)
      .populate('category')
      .populate('collectionRef')
      .sort(sortObj);

    // Apply Access Control Rules before returning products
    // (locked categories are blanked/marked locked for unauthorized roles)
    const processedProducts = await Promise.all(
      products.map(async (prod) => {
        const isCatLocked = prod.category?.isLocked;
        const cleanProd = prod.toObject();

        if (isCatLocked && userRole !== 'Admin') {
          // Check user permission
          const allowed = await hasPermission(userId, prod.category._id);
          if (!allowed) {
            cleanProd.isLockedForUser = true;
            // Redact details for guest/unauthorized preview
            cleanProd.description = 'This product is in a locked category. Request access to unlock.';
            cleanProd.media = { images: ['/favicon.svg'], videos: [], pdfs: [] }; // redact media
          }
        }
        return cleanProd;
      })
    );

    return res.json({ success: true, products: processedProducts });
  } catch (error) {
    console.error('Fetch Products API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/products/:slug (Get single product by slug)
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    // Read Auth token to check category locks
    const token = req.cookies.token;
    const decoded = token ? verifyToken(token) : null;
    const userId = decoded?.id;
    const userRole = decoded?.role;

    const product = await Product.findOne({ slug })
      .populate('category')
      .populate('collectionRef');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const isCatLocked = product.category?.isLocked;
    const cleanProd = product.toObject();

    if (isCatLocked && userRole !== 'Admin') {
      // Check user permission
      const allowed = await hasPermission(userId, product.category._id);
      if (!allowed) {
        cleanProd.isLockedForUser = true;
        // Redact details for guest/unauthorized preview
        cleanProd.description = 'This product is in a locked category. Request access to unlock.';
        cleanProd.media = { images: ['/favicon.svg'], videos: [], pdfs: [] }; // redact media
      }
    }

    return res.json({ success: true, product: cleanProd });
  } catch (error) {
    console.error('Fetch Single Product API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/products (Bulk SKU Lookup)
router.post('/', async (req, res) => {
  try {
    const { skus } = req.body;

    if (!skus || !Array.isArray(skus)) {
      return res.status(400).json({ message: 'List of SKUs is required' });
    }

    // Trim and filter empty spaces
    const cleanSkus = skus.map((s) => s.trim()).filter((s) => s.length > 0);

    const products = await Product.find({
      sku: { $in: cleanSkus }
    })
      .populate('category')
      .populate('collectionRef');

    return res.json({ success: true, products });
  } catch (error) {
    console.error('Bulk SKU API Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
