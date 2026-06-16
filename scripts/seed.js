import mongoose from 'mongoose';
import dbConnect from '../src/lib/db.js';
import Category from '../src/lib/models/Category.js';
import Collection from '../src/lib/models/Collection.js';
import Product from '../src/lib/models/Product.js';
import User from '../src/lib/models/User.js';
import bcrypt from 'bcryptjs';

const SEED_CATEGORIES = [
  {
    name: 'Rings',
    slug: 'rings',
    subcategories: ['Diamond Rings', 'Gold Rings', 'White Gold Rings', 'Rose Gold Rings', 'Platinum Rings', 'Adjustable Rings', 'Thumb Rings', 'Couple Bands', 'Men\'s Rings', 'Kids Rings', 'Solitaire Rings', 'Engagement Rings'],
    isLocked: false
  },
  {
    name: 'Earrings',
    slug: 'earrings',
    subcategories: ['Studs', 'Hoops', 'Drops', 'Danglers', 'Jhumkas', 'Chandbali', 'Multi Pierced', 'Sui Dhaga', 'Ear Cuffs', 'Pearl Earrings', 'Diamond Earrings', 'Gemstone Earrings', 'Front Back Earrings', 'Men\'s Earrings', 'Kids Earrings', 'Navaratna Earrings'],
    isLocked: false
  },
  {
    name: 'Pendants',
    slug: 'pendants',
    subcategories: ['Alphabet Pendants', 'Mangalsutra Pendants', 'Religious Pendants', 'Diamond Pendants', 'Fashion Pendants', 'Pearl Pendants', 'Heart Pendants', 'Solitaire Pendants', 'Men\'s Pendants'],
    isLocked: true // Locked by default for B2B Dealers
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    subcategories: ['Bridal Necklaces', 'Choker Necklaces', 'Long Necklaces', 'Diamond Necklaces', 'Gold Necklaces', 'Pearl Necklaces', 'Antique Necklaces', 'Temple Necklaces'],
    isLocked: false
  },
  {
    name: 'Mangalsutra',
    slug: 'mangalsutra',
    subcategories: ['Diamond Mangalsutra', 'Gold Mangalsutra', 'Mangalsutra Chains', 'Mangalsutra Pendants', 'Modern Mangalsutra', 'Daily Wear Mangalsutra'],
    isLocked: false
  },
  {
    name: 'Bangles',
    slug: 'bangles',
    subcategories: ['Plain Gold Bangles', 'Diamond Bangles', 'Bridal Bangles', 'Antique Bangles', 'Kids Bangles'],
    isLocked: false
  },
  {
    name: 'Bracelets',
    slug: 'bracelets',
    subcategories: ['Men\'s Bracelets', 'Women\'s Bracelets', 'Adjustable Bracelets', 'Diamond Bracelets', 'Gold Bracelets', 'Mangalsutra Bracelets'],
    isLocked: false
  },
  {
    name: 'Chains',
    slug: 'chains',
    subcategories: ['Gold Chains', 'Men\'s Chains', 'Women\'s Chains', 'Platinum Chains', 'Lightweight Chains'],
    isLocked: false
  },
  {
    name: 'Nose Jewellery',
    slug: 'nose-jewellery',
    subcategories: ['Nose Pins', 'Nose Rings', 'Nose Screws'],
    isLocked: true
  },
  {
    name: 'Kadas',
    slug: 'kadas',
    subcategories: ['Gold Kadas', 'Men\'s Kadas'],
    isLocked: false
  },
  {
    name: 'Charms',
    slug: 'charms',
    subcategories: ['Gold Charms', 'Bracelet Charms'],
    isLocked: false
  },
  {
    name: 'Gold Coins',
    slug: 'gold-coins',
    subcategories: ['1 Gram', '2 Gram', '5 Gram', '10 Gram', '20 Gram'],
    isLocked: false
  },
  {
    name: 'Men\'s Jewellery',
    slug: 'mens-jewellery',
    subcategories: ['Rings', 'Chains', 'Bracelets', 'Kadas', 'Pendants', 'Studs', 'Cufflinks'],
    isLocked: false
  },
  {
    name: 'Kids Jewellery',
    slug: 'kids-jewellery',
    subcategories: ['Earrings', 'Pendants', 'Necklaces', 'Bracelets', 'Rings', 'Bangles', 'Nazariya'],
    isLocked: false
  }
];

const SEED_COLLECTIONS = [
  { name: 'New Arrivals', slug: 'new-arrivals', tagline: 'The Latest Creations', description: 'Explore our newly curated additions, freshly forged by our master karigars.' },
  { name: 'Best Sellers', slug: 'best-sellers', tagline: 'Time-Tested Favorites', description: 'The most popular heirloom items selected by top retail stores across the country.' },
  { name: 'Bridal Collection', slug: 'bridal-collection', tagline: 'Generational Legacy', description: 'Grand necklaces, sets, and heavy bangles designed for the traditional Indian bride.' },
  { name: 'Antique Collection', slug: 'antique-collection', tagline: 'Vintaged Gold Art', description: 'Features deep hand-applied oxide patinas and detailed embossing matching royal historic relics.' },
  { name: 'Temple Collection', slug: 'temple-collection', tagline: 'Sacred Iconography', description: 'Detailed gold engravings of deities and sacred architectural moldings from South India.' },
  { name: 'Lightweight Collection', slug: 'lightweight-collection', tagline: 'Daily Comfort', description: 'Minimal structures crafted for maximum impact and visual size with lesser metal weight.' },
  { name: 'Daily Wear Collection', slug: 'daily-wear-collection', tagline: 'Modern Simplicity', description: 'Simple bands, small chains, and studs suited for subtle everyday elegance.' },
  { name: 'Wedding Collection', slug: 'wedding-collection', tagline: 'Celebration Masterpieces', description: 'Statement jewellery designed to match luxury festive attire.' },
  { name: 'Premium Collection', slug: 'premium-collection', tagline: 'Exclusive Vetted Luxe', description: 'Specialty high-karat gold sets featuring top-tier diamonds, rubies, and emeralds.' },
  { name: 'Export Collection', slug: 'export-collection', tagline: 'Global Aesthetics', description: 'Crafted to align with international style guidelines, lighter cuts, and modern settings.' }
];

const MOCK_IMAGES = [
  '/images/media__1781594505197.jpg',
  '/images/media__1781595410539.jpg',
  '/images/media__1781595261981.jpg',
  '/images/media__1781594819798.png',
  '/images/media__1781595315639.jpg',
  '/images/media__1781594496022.jpg',
  '/images/media__1781594505203.jpg',
  '/images/media__1781594505207.jpg',
  '/images/media__1781590846238.png',
  '/images/media__1781591238935.png'
];

async function seed() {
  console.log('Connecting to database...');
  await dbConnect();

  console.log('Clearing existing database records...');
  await User.deleteMany({});
  await Category.deleteMany({});
  await Collection.deleteMany({});
  await Product.deleteMany({});

  console.log('Seeding default Admin and Dealer accounts...');
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash('yash123456', salt);

  const adminUser = await User.create({
    name: 'Yash Naye',
    companyName: 'Yash Ornaments Admin',
    email: 'admin@yashornaments.com',
    passwordHash,
    mobile: '9664856004',
    city: 'Ahmedabad',
    state: 'Gujarat',
    businessType: 'Wholesaler',
    role: 'Admin',
    status: 'Approved',
    createdAt: new Date()
  });

  const dealerUser = await User.create({
    name: 'Rajesh Jewellers',
    companyName: 'Rajesh & Sons Fine Gold',
    email: 'dealer@yashornaments.com',
    passwordHash,
    mobile: '9876543210',
    city: 'Mumbai',
    state: 'Maharashtra',
    gstNumber: '27AAAAA1111A1Z1',
    businessType: 'Retailer',
    role: 'Dealer',
    status: 'Approved',
    createdAt: new Date()
  });

  console.log('Seeding Categories...');
  const categoriesMap = {};
  for (const catData of SEED_CATEGORIES) {
    const doc = await Category.create(catData);
    categoriesMap[doc.slug] = doc;
  }

  console.log('Seeding Collections...');
  const collectionsMap = {};
  for (const colData of SEED_COLLECTIONS) {
    const doc = await Collection.create(colData);
    collectionsMap[doc.slug] = doc;
  }

  console.log('Generating and seeding 45+ mock ornaments...');
  const productsToSeed = [
    // RINGS
    {
      sku: 'RG-1001',
      name: 'Princess Cut Solitaire Ring',
      description: 'Stunning 1.5 carat princess-cut solitaire diamond set in a minimalist 18kt white gold crown band. A timeless choice for engagements.',
      categorySlug: 'rings',
      subcategory: 'Solitaire Rings',
      collectionSlug: 'new-arrivals',
      weight: 4.8,
      purity: '18KT',
      metalType: 'White Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: true
    },
    {
      sku: 'RG-1002',
      name: 'Antique Peacock Gold Band',
      description: 'Hand-engraved traditional peacock details with deep oxidation highlights. Made in high-purity 22kt hallmarked gold.',
      categorySlug: 'rings',
      subcategory: 'Gold Rings',
      collectionSlug: 'antique-collection',
      weight: 7.2,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'RG-1003',
      name: 'Rose Gold CZ Wave Ring',
      description: 'Elegant dual-wave shank band studded with micro-pave Cubic Zirconia diamonds. Minimalist, premium rose-gold finish.',
      categorySlug: 'rings',
      subcategory: 'Rose Gold Rings',
      collectionSlug: 'daily-wear-collection',
      weight: 3.5,
      purity: '18KT',
      metalType: 'Rose Gold',
      stones: ['CZ'],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'RG-1004',
      name: 'Men\'s Platinum Hammered Band',
      description: 'Heavy platinum solid band with a masculine hammered-matte finish and rounded comfort fit edges.',
      categorySlug: 'rings',
      subcategory: 'Men\'s Rings',
      collectionSlug: 'export-collection',
      weight: 9.4,
      purity: '18KT',
      metalType: 'Platinum',
      stones: [],
      isFeatured: false,
      isNewArrival: true
    },
    {
      sku: 'RG-1005',
      name: 'Bridal Engagement Halo Ring',
      description: 'Features a brilliant round-cut central diamond surrounded by a double-row micro-diamond halo in 18kt gold.',
      categorySlug: 'rings',
      subcategory: 'Engagement Rings',
      collectionSlug: 'bridal-collection',
      weight: 5.6,
      purity: '18KT',
      metalType: 'Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: false
    },
    // EARRINGS
    {
      sku: 'ER-2001',
      name: 'Kundan Floral Jhumka',
      description: 'Traditional heavy gold Jhumkas displaying Kundan setting patterns, green enamel detailing, and fresh water pearl drop droplets.',
      categorySlug: 'earrings',
      subcategory: 'Jhumkas',
      collectionSlug: 'temple-collection',
      weight: 18.5,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Pearl', 'Gemstone'],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'ER-2002',
      name: 'Brilliant Diamond Studs',
      description: 'Four-prong diamond solitaire studs with maximum brilliance and clarity. Ideal everyday signature B2B item.',
      categorySlug: 'earrings',
      subcategory: 'Studs',
      collectionSlug: 'daily-wear-collection',
      weight: 2.1,
      purity: '18KT',
      metalType: 'White Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: true
    },
    {
      sku: 'ER-2003',
      name: 'Ruby Chandbali Hoops',
      description: 'Crescent-shaped traditional Chandbalis decorated with custom-cut natural rubies and diamond outlines.',
      categorySlug: 'earrings',
      subcategory: 'Chandbali',
      collectionSlug: 'wedding-collection',
      weight: 14.2,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Ruby', 'Diamond'],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'ER-2004',
      name: 'Rose Gold Diamond Drops',
      description: 'Asymmetric hanging leaf motifs encrusted with diamonds. Modern chic design with extremely fluid dangling joints.',
      categorySlug: 'earrings',
      subcategory: 'Drops',
      collectionSlug: 'lightweight-collection',
      weight: 5.1,
      purity: '18KT',
      metalType: 'Rose Gold',
      stones: ['Diamond'],
      isFeatured: false,
      isNewArrival: true
    },
    {
      sku: 'ER-2005',
      name: 'Navaratna Traditional Sui Dhaga',
      description: 'Fine needle-thread hanging earrings featuring the nine sacred gemstones arranged in traditional Vedic patterns.',
      categorySlug: 'earrings',
      subcategory: 'Navaratna Earrings',
      collectionSlug: 'antique-collection',
      weight: 8.8,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Navaratna', 'Ruby', 'Emerald', 'Sapphire', 'Pearl'],
      isFeatured: true,
      isNewArrival: false
    },
    // PENDANTS
    {
      sku: 'PD-3001',
      name: 'Alphabet "S" Diamond Pendant',
      description: 'Custom alphabet block letter studded with brilliant round pavé diamonds in 18kt gold. Minimalist styling.',
      categorySlug: 'pendants',
      subcategory: 'Alphabet Pendants',
      collectionSlug: 'daily-wear-collection',
      weight: 1.8,
      purity: '18KT',
      metalType: 'Gold',
      stones: ['Diamond'],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'PD-3002',
      name: 'Gold Ganesha Religious Pendant',
      description: 'Delicately embossed 24kt gold foil Ganesha design encased inside a protective 22kt circular frame.',
      categorySlug: 'pendants',
      subcategory: 'Religious Pendants',
      collectionSlug: 'temple-collection',
      weight: 4.5,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'PD-3003',
      name: 'Solitaire Heart Diamond Pendant',
      description: 'A single heart-shaped solitaire diamond hanging on a delicate bail. Exquisite high-end finish.',
      categorySlug: 'pendants',
      subcategory: 'Heart Pendants',
      collectionSlug: 'premium-collection',
      weight: 2.3,
      purity: '18KT',
      metalType: 'White Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: true
    },
    // NECKLACES
    {
      sku: 'NK-4001',
      name: 'Imperial Kundan Bridal Choker',
      description: 'An imposing wide collar bridal choker displaying dense hand-set Kundan raw glass stones, emerald tumbles, and gold bead borders.',
      categorySlug: 'necklaces',
      subcategory: 'Bridal Necklaces',
      collectionSlug: 'bridal-collection',
      weight: 78.4,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Gemstone', 'Emerald'],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'NK-4002',
      name: 'Royal Heritage Temple Necklace',
      description: 'Laxmi-coins (Kasulaperu) necklace with hand-carved temple motifs, flanked by cabochon rubies and gold lace strings.',
      categorySlug: 'necklaces',
      subcategory: 'Temple Necklaces',
      collectionSlug: 'temple-collection',
      weight: 42.1,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Ruby'],
      isFeatured: true,
      isNewArrival: true
    },
    {
      sku: 'NK-4003',
      name: 'Minimalist Diamond Line Collar',
      description: 'Continuous tennis-style line of brilliant-cut diamonds. Sits elegantly on the collar bone. Made in 18kt white gold.',
      categorySlug: 'necklaces',
      subcategory: 'Diamond Necklaces',
      collectionSlug: 'premium-collection',
      weight: 24.5,
      purity: '18KT',
      metalType: 'White Gold',
      stones: ['Diamond'],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'NK-4004',
      name: 'Antique Filigree Gold Rope Choker',
      description: 'Complex wire filigree patterns forming cylindrical mesh beads, strung in a vintage style heavy gold choker.',
      categorySlug: 'necklaces',
      subcategory: 'Antique Necklaces',
      collectionSlug: 'antique-collection',
      weight: 32.8,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: false,
      isNewArrival: false
    },
    // MANGALSUTRA
    {
      sku: 'MS-5001',
      name: 'Solitaire Diamond Mangalsutra',
      description: 'Minimalist black-beads chain featuring a single dangling round solitaire diamond in 18kt yellow gold. Built for modern daily wear.',
      categorySlug: 'mangalsutra',
      subcategory: 'Diamond Mangalsutra',
      collectionSlug: 'daily-wear-collection',
      weight: 6.2,
      purity: '18KT',
      metalType: 'Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: true
    },
    {
      sku: 'MS-5002',
      name: 'Traditional Gold Mangalsutra',
      description: 'Double strand black beads chain with hand-stamped traditional floral gold cups (Wati) representing marital longevity.',
      categorySlug: 'mangalsutra',
      subcategory: 'Gold Mangalsutra',
      collectionSlug: 'wedding-collection',
      weight: 12.4,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: false,
      isNewArrival: false
    },
    // BANGLES
    {
      sku: 'BG-6001',
      name: 'Traditional Broad Antique Kada',
      description: 'Screw-lock opening broad single bangle featuring intricate wire filigree work, detailed with leaf engravings.',
      categorySlug: 'bangles',
      subcategory: 'Antique Bangles',
      collectionSlug: 'antique-collection',
      weight: 26.5,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: true,
      isNewArrival: false
    },
    {
      sku: 'BG-6002',
      name: 'Classic Diamond Bangle Set',
      description: 'Set of two slim bangles encrusted with parallel rows of round brilliant-cut diamonds in 18kt white gold.',
      categorySlug: 'bangles',
      subcategory: 'Diamond Bangles',
      collectionSlug: 'premium-collection',
      weight: 19.8,
      purity: '18KT',
      metalType: 'White Gold',
      stones: ['Diamond'],
      isFeatured: true,
      isNewArrival: true
    },
    // BRACELETS
    {
      sku: 'BR-7001',
      name: 'Men\'s Bold Cuban Link Bracelet',
      description: 'Thick Cuban link bracelet with a high-polish finish and integrated safety box clasp. Heavy solid structure.',
      categorySlug: 'bracelets',
      subcategory: 'Men\'s Bracelets',
      collectionSlug: 'export-collection',
      weight: 34.2,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'BR-7002',
      name: 'Adjustable Solitaire Chain Bracelet',
      description: 'Delicate slider link chain bracelet featuring three brilliant bezel-set solitaire diamonds.',
      categorySlug: 'bracelets',
      subcategory: 'Adjustable Bracelets',
      collectionSlug: 'daily-wear-collection',
      weight: 4.1,
      purity: '18KT',
      metalType: 'Rose Gold',
      stones: ['Diamond', 'Solitaire'],
      isFeatured: true,
      isNewArrival: true
    },
    // CHAINS
    {
      sku: 'CH-8001',
      name: 'Premium 22kt Figaro Gold Chain',
      description: 'Solid Figaro chain design, repeating 3 short links and 1 long link. Sits smoothly, ideal for men.',
      categorySlug: 'chains',
      subcategory: 'Gold Chains',
      collectionSlug: 'daily-wear-collection',
      weight: 14.5,
      purity: '22KT',
      metalType: 'Gold',
      stones: [],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'CH-8002',
      name: 'Lightweight Rose Gold Rope Chain',
      description: 'Hollow rope-twist technology chain offering maximum visual volume and light reflection with low metal weight.',
      categorySlug: 'chains',
      subcategory: 'Lightweight Chains',
      collectionSlug: 'lightweight-collection',
      weight: 5.2,
      purity: '18KT',
      metalType: 'Rose Gold',
      stones: [],
      isFeatured: false,
      isNewArrival: true
    },
    // NOSE JEWELLERY
    {
      sku: 'NJ-9001',
      name: 'CZ Studded Nose Pin',
      description: 'Single sparkling CZ stone with a secure twist-wire backing in 18kt yellow gold.',
      categorySlug: 'nose-jewellery',
      subcategory: 'Nose Pins',
      collectionSlug: 'daily-wear-collection',
      weight: 0.6,
      purity: '18KT',
      metalType: 'Gold',
      stones: ['CZ'],
      isFeatured: false,
      isNewArrival: false
    },
    {
      sku: 'NJ-9002',
      name: 'Classic Maharashtrian Nath',
      description: 'Traditional press nose ring detailed with red ruby beads, emerald beads, and white pearls. Highly festive design.',
      categorySlug: 'nose-jewellery',
      subcategory: 'Nose Rings',
      collectionSlug: 'wedding-collection',
      weight: 2.8,
      purity: '22KT',
      metalType: 'Gold',
      stones: ['Pearl', 'Ruby', 'Emerald'],
      isFeatured: true,
      isNewArrival: false
    }
  ];

  // Dynamically pad products to reach 45+ items covering categories
  // We will generate variations of existing templates to fill up the list
  const templates = [...productsToSeed];
  let currentId = 10;
  while (productsToSeed.length < 45) {
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    const id = currentId++;
    const sku = `${randomTemplate.sku.split('-')[0]}-${id}`;
    
    // vary the weight slightly
    const weight = parseFloat((randomTemplate.weight * (0.8 + Math.random() * 0.4)).toFixed(1));
    const purity = Math.random() > 0.4 ? '22KT' : '18KT';
    const metalType = Math.random() > 0.6 ? 'Rose Gold' : (Math.random() > 0.5 ? 'White Gold' : 'Gold');
    
    productsToSeed.push({
      sku,
      name: `Premium ${randomTemplate.subcategory} (${sku})`,
      description: `A unique variation of our classic ${randomTemplate.name}. Features customized fine filigree overlays and lightweight structural core technology for high durability.`,
      categorySlug: randomTemplate.categorySlug,
      subcategory: randomTemplate.subcategory,
      collectionSlug: randomTemplate.collectionSlug,
      weight,
      purity,
      metalType,
      stones: randomTemplate.stones,
      isFeatured: Math.random() > 0.7,
      isNewArrival: Math.random() > 0.7
    });
  }

  // Insert products with mapped objectIds
  console.log(`Inserting ${productsToSeed.length} database products...`);
  for (const p of productsToSeed) {
    const cat = categoriesMap[p.categorySlug];
    const col = collectionsMap[p.collectionSlug];
    if (!cat || !col) {
      console.warn(`Skipping SKU ${p.sku} due to missing category (${p.categorySlug}) or collection (${p.collectionSlug})`);
      continue;
    }

    // Assign dynamic image list
    const imagesCount = 1 + Math.floor(Math.random() * 3);
    const images = [];
    for (let i = 0; i < imagesCount; i++) {
      const idx = (productsToSeed.indexOf(p) + i) % MOCK_IMAGES.length;
      images.push(MOCK_IMAGES[idx]);
    }

    await Product.create({
      sku: p.sku,
      slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + p.sku.toLowerCase(),
      name: p.name,
      description: p.description,
      category: cat._id,
      subcategory: p.subcategory,
      collectionRef: col._id,
      weight: p.weight,
      purity: p.purity,
      metalType: p.metalType,
      stones: p.stones,
      media: {
        images,
        videos: Math.random() > 0.5 ? [] : ['/videos/placeholder.mp4'],
        pdfs: ['/pdfs/mock_catalog.pdf']
      },
      isFeatured: p.isFeatured,
      isNewArrival: p.isNewArrival,
      createdAt: new Date()
    });
  }

  console.log('Database successfully seeded!');
  console.log(`Created Admin: admin@yashornaments.com (Password: yash123456)`);
  console.log(`Created Dealer: dealer@yashornaments.com (Password: yash123456)`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding encountered an error:', err);
  process.exit(1);
});
