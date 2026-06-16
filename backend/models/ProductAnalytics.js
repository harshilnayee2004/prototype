import mongoose from 'mongoose';

const ProductAnalyticsSchema = new mongoose.Schema({
  productId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true,
    unique: true 
  },
  viewsCount: { type: Number, default: 0 },
  inquiryCount: { type: Number, default: 0 },
  wishlistCount: { type: Number, default: 0 },
  lastViewedAt: { type: Date, default: Date.now }
});

export default mongoose.models.ProductAnalytics || mongoose.model('ProductAnalytics', ProductAnalyticsSchema);
