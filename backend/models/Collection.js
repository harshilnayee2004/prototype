import mongoose from 'mongoose';

const CollectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  tagline: { type: String, default: '' },
  description: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Collection || mongoose.model('Collection', CollectionSchema);
