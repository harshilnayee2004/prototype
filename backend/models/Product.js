import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  subcategory: { type: String, required: true },
  collectionRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Collection', required: true },
  weight: { type: Number, required: true }, // Net gold weight in grams
  purity: { 
    type: String, 
    enum: ['18KT', '22KT', '24KT'], 
    required: true 
  },
  metalType: { 
    type: String, 
    enum: ['Gold', 'Rose Gold', 'White Gold', 'Platinum'], 
    required: true 
  },
  stones: [{ 
    type: String, 
    enum: ['Diamond', 'CZ', 'Pearl', 'Gemstone', 'Ruby', 'Emerald', 'Sapphire', 'Navaratna', 'Solitaire'] 
  }],
  media: {
    images: { type: [String], default: [] },
    videos: { type: [String], default: [] },
    pdfs: { type: [String], default: [] }
  },
  isFeatured: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
