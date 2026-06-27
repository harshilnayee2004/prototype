// frontend/src/data/mockProducts.js

const CATEGORIES = ['Rings', 'Earrings', 'Pendants', 'Necklaces', 'Mangalsutra', 'Bangles', 'Bracelets', 'Chains', 'Nose Jewellery', 'Kadas', 'Gold Coins', "Men's Jewellery", "Kids Jewellery"];
const METALS = ['Gold', 'Rose Gold', 'White Gold', 'Platinum'];
const PURITY = ['18KT', '22KT', '24KT'];
const STONES = [[], ['Diamond'], ['CZ'], ['Pearl'], ['Ruby', 'Emerald'], ['Navaratna'], ['Diamond', 'Solitaire']];
const COLLECTIONS = ['New Arrivals', 'Best Sellers', 'Bridal Collection', 'Antique Collection', 'Temple Collection', 'Lightweight Collection', 'Daily Wear Collection', 'Wedding Collection', 'Premium Collection', 'Export Collection'];

const NAME_PARTS = {
  Rings: ['Solitaire Band', 'Adjustable Ring', 'Engagement Ring', 'Couple Band', 'Cocktail Ring', 'Thumb Ring'],
  Earrings: ['Stud Earrings', 'Hoop Earrings', 'Jhumka', 'Chandbali', 'Drop Earrings', 'Danglers'],
  Pendants: ['Alphabet Pendant', 'Religious Pendant', 'Diamond Pendant', 'Heart Pendant', 'Fashion Pendant'],
  Necklaces: ['Choker Necklace', 'Long Necklace', 'Bridal Necklace', 'Temple Necklace', 'Antique Necklace'],
  Mangalsutra: ['Diamond Mangalsutra', 'Daily Wear Mangalsutra', 'Modern Mangalsutra Chain'],
  Bangles: ['Plain Gold Bangle', 'Diamond Bangle', 'Bridal Bangle Set', 'Antique Bangle'],
  Bracelets: ['Tennis Bracelet', 'Adjustable Bracelet', "Men's Bracelet", 'Charm Bracelet'],
  Chains: ['Figaro Chain', 'Rope Chain', 'Box Chain', 'Curb Chain'],
  'Nose Jewellery': ['Nose Pin', 'Nath', 'Nose Ring'],
  Kadas: ["Men's Kada", 'Plain Gold Kada'],
  'Gold Coins': ['5 Gram Coin', '10 Gram Coin', '1 Gram Coin'],
  "Men's Jewellery": ['Cufflinks', "Men's Ring", "Men's Chain"],
  "Kids Jewellery": ['Kids Nazariya', 'Kids Bangle Set', 'Kids Earrings']
};

const ADJECTIVES = ['Premium', 'Classic', 'Elegant', 'Royal', 'Modern', 'Heritage', 'Signature', 'Artisan', 'Timeless', 'Exquisite'];

const PLACEHOLDER_IMAGES = [
  '/images/media__1781595410539.jpg',
  '/images/media__1781595410539.jpg',
  '/images/media__1781595261981.jpg',
  '/images/media__1781594819798.png',
  '/images/media__1781595315639.jpg',
  '/images/media__1781594496022.jpg',
  '/images/media__1781594505203.jpg',
  '/images/media__1781594505207.jpg',
  '/images/media__1781594496022.jpg',
  '/images/media__1781591238935.png'
];

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateProducts(count = 150) {
  const products = [];
  const prefixMap = { Rings: 'RG', Earrings: 'ER', Pendants: 'PN', Necklaces: 'NK', Mangalsutra: 'MS', Bangles: 'BG', Bracelets: 'BR', Chains: 'CH', 'Nose Jewellery': 'NJ', Kadas: 'KD', 'Gold Coins': 'GC', "Men's Jewellery": 'MJ', "Kids Jewellery": 'KJ' };

  for (let i = 1; i <= count; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const namePartsList = NAME_PARTS[category] || ['Fine Ornament'];
    const namePart = namePartsList[Math.floor(Math.random() * namePartsList.length)];
    const adjective = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const purity = PURITY[Math.floor(Math.random() * PURITY.length)];
    const metal = METALS[Math.floor(Math.random() * METALS.length)];
    const stones = STONES[Math.floor(Math.random() * STONES.length)];
    const collection = COLLECTIONS[Math.floor(Math.random() * COLLECTIONS.length)];
    const weight = parseFloat((1 + Math.random() * 45).toFixed(1));
    const prefix = prefixMap[category] || 'YO';
    const sku = `${prefix}-${1000 + i}`;
    const name = `${adjective} ${namePart}`;
    const imageCount = 1 + Math.floor(Math.random() * 3);
    const images = Array.from({ length: imageCount }, (_, idx) => PLACEHOLDER_IMAGES[(i + idx) % PLACEHOLDER_IMAGES.length]);
    const isLockedCategory = category === 'Pendants' || category === 'Nose Jewellery';

    products.push({
      _id: `prod_${i}`,
      sku,
      slug: `${slugify(name)}-${sku.toLowerCase()}`,
      name,
      description: `Handcrafted ${namePart.toLowerCase()} featuring fine detailing and premium ${purity} ${metal.toLowerCase()} finish. Ideal for ${collection.toLowerCase()} buyers looking for consistent quality and design.`,
      category: {
        _id: `cat_${CATEGORIES.indexOf(category) + 1}`,
        name: category,
        slug: slugify(category),
        isLocked: isLockedCategory,
        subcategories: NAME_PARTS[category] || []
      },
      categorySlug: slugify(category),
      subcategory: namePart,
      collectionRef: {
        _id: `col_${COLLECTIONS.indexOf(collection) + 1}`,
        name: collection,
        slug: slugify(collection),
        tagline: `${collection} Premium Release`
      },
      collection,
      weight,
      purity,
      metalType: metal,
      stones,
      media: {
        images,
        videos: [],
        pdfs: []
      },
      isFeatured: i % 7 === 0 || i % 15 === 0, // ensure reasonable featured density
      isNewArrival: i % 6 === 0 || i % 13 === 0, // new arrivals flag
      isLockedForUser: isLockedCategory, // keep locked category reference
      views: Math.floor(Math.random() * 500) + 10,
      inquiryCount: Math.floor(Math.random() * 40) + 2,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 120) * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  return products;
}

export const MOCK_PRODUCTS = generateProducts(150);
export const MOCK_CATEGORIES = CATEGORIES.map((cat, idx) => ({
  _id: `cat_${idx + 1}`,
  name: cat,
  slug: slugify(cat),
  isLocked: cat === 'Pendants' || cat === 'Nose Jewellery',
  subcategories: NAME_PARTS[cat] || []
}));
export const MOCK_COLLECTIONS = COLLECTIONS.map((col, idx) => ({
  _id: `col_${idx + 1}`,
  name: col,
  slug: slugify(col),
  tagline: `${col} Premium Release`,
  description: `A fine selection of handcrafted gold and platinum ornaments from the exclusive ${col} curation.`,
  coverImage: PLACEHOLDER_IMAGES[idx % PLACEHOLDER_IMAGES.length]
}));
