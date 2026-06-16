import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Product from '../../../lib/models/Product';
import Category from '../../../lib/models/Category';
import Collection from '../../../lib/models/Collection';
import CategoryPermission from '../../../lib/models/CategoryPermission';
import { verifyToken } from '../../../lib/jwt';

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

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);

    // Read Auth token to check category locks
    const token = request.cookies.get('token')?.value;
    const decoded = token ? verifyToken(token) : null;
    const userId = decoded?.id;
    const userRole = decoded?.role;

    // Filters
    const query = {};

    // 1. Text Search / Product Code Search
    const search = searchParams.get('search')?.trim();
    if (search) {
      // Direct SKU lookup or Name regex matching
      query.$or = [
        { sku: { $regex: search, $options: 'i' } },
        { name: { $regex: search, $options: 'i' } },
        { subcategory: { $regex: search, $options: 'i' } }
      ];
    }

    // 2. Category / Subcategory Filters
    const categorySlug = searchParams.get('category');
    if (categorySlug && categorySlug !== 'all') {
      const cat = await Category.findOne({ slug: categorySlug });
      if (cat) {
        query.category = cat._id;
      }
    }

    const subcategory = searchParams.get('subcategory');
    if (subcategory && subcategory !== 'all') {
      query.subcategory = subcategory;
    }

    // 3. Collection Filters
    const collectionSlug = searchParams.get('collection');
    if (collectionSlug && collectionSlug !== 'all') {
      const col = await Collection.findOne({ slug: collectionSlug });
      if (col) {
        query.collectionRef = col._id;
      }
    }

    // 4. Metal Type Filters
    const metalType = searchParams.get('metal');
    if (metalType && metalType !== 'all') {
      query.metalType = metalType;
    }

    // 5. Purity Filters
    const purity = searchParams.get('purity');
    if (purity && purity !== 'all') {
      query.purity = purity;
    }

    // 6. Stone Filters
    const stone = searchParams.get('stone');
    if (stone && stone !== 'all') {
      query.stones = stone;
    }

    // 7. Weight Filters
    const weightRange = searchParams.get('weight');
    if (weightRange && weightRange !== 'all') {
      if (weightRange === '0-5g') {
        query.weight = { $gte: 0, $lte: 5 };
      } else if (weightRange === '5-10g') {
        query.weight = { $gt: 5, $lte: 10 };
      } else if (weightRange === '10-20g') {
        query.weight = { $gt: 10, $lte: 20 };
      } else if (weightRange === '20-50g') {
        query.weight = { $gt: 20, $lte: 5 };
      } else if (weightRange === '50g+') {
        query.weight = { $gt: 50 };
      }
    }

    // 8. Gender Filters (Derived from subcategory naming matching)
    const gender = searchParams.get('gender');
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
        // women is generally default, but we filter out kids and mens
        query.subcategory = { $not: { $regex: "Men's|Men|Kids|Kid|Nazariya", $options: 'i' } };
      } else if (gender === 'Unisex') {
        query.$or = [
          { name: { $regex: "Unisex", $options: 'i' } },
          { subcategory: { $regex: "Unisex", $options: 'i' } }
        ];
      }
    }

    // 9. New Arrival / Featured Filters
    const isNew = searchParams.get('new');
    if (isNew === 'true') {
      query.isNewArrival = true;
    }

    const isFeatured = searchParams.get('featured');
    if (isFeatured === 'true') {
      query.isFeatured = true;
    }

    // Sorting
    const sortParam = searchParams.get('sort') || 'newest';
    let sortObj = { createdAt: -1 };
    if (sortParam === 'weight-asc') {
      sortObj = { weight: 1 };
    } else if (sortParam === 'weight-desc') {
      sortObj = { weight: -1 };
    } else if (sortParam === 'featured') {
      sortObj = { isFeatured: -1, createdAt: -1 };
    }

    // Fetch products
    const products = await Product.find(query)
      .populate('category')
      .populate('collectionRef')
      .sort(sortObj);

    // Apply Access Control Rules before returning products
    // (locked categories are blanked/marked locked for unauthorized roles)
    const processedProducts = await Promise.all(products.map(async (prod) => {
      const isCatLocked = prod.category?.isLocked;
      const cleanProd = prod.toObject();

      if (isCatLocked && userRole !== 'Admin') {
        // Check user permission
        const allowed = await hasPermission(userId, prod.category._id);
        if (!allowed) {
          cleanProd.isLockedForUser = true;
          // Redact details for guest preview
          cleanProd.description = 'This product is in a locked category. Request access to unlock.';
          cleanProd.media = { images: ['/favicon.svg'], videos: [], pdfs: [] }; // redact media
        }
      }
      return cleanProd;
    }));

    return NextResponse.json({ success: true, products: processedProducts });
  } catch (error) {
    console.error('Fetch Products API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

// Bulk SKU Lookup API Route
export async function POST(request) {
  try {
    await dbConnect();
    const { skus } = await request.json();

    if (!skus || !Array.isArray(skus)) {
      return NextResponse.json({ message: 'List of SKUs is required' }, { status: 400 });
    }

    // Trim and filter empty spaces
    const cleanSkus = skus.map(s => s.trim()).filter(s => s.length > 0);

    const products = await Product.find({
      sku: { $in: cleanSkus }
    }).populate('category').populate('collectionRef');

    return NextResponse.json({ success: true, products });
  } catch (error) {
    console.error('Bulk SKU API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
