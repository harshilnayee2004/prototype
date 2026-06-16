import mongoose from 'mongoose';

const InquiryAnalyticsSchema = new mongoose.Schema({
  categoryId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  subcategory: { type: String, required: true },
  weightRange: { 
    type: String, 
    enum: ['0-5g', '5-10g', '10-20g', '20-50g', '50g+'], 
    required: true 
  },
  count: { type: Number, default: 1 },
  updatedAt: { type: Date, default: Date.now }
});

// Compound unique key to keep aggregated analytics concise
InquiryAnalyticsSchema.index({ categoryId: 1, subcategory: 1, weightRange: 1 }, { unique: true });

export default mongoose.models.InquiryAnalytics || mongoose.model('InquiryAnalytics', InquiryAnalyticsSchema);
