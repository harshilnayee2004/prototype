import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  products: [{
    sku: { type: String, required: true },
    name: { type: String, required: true },
    weight: { type: Number, required: true },
    purity: { type: String, required: true }
  }],
  totalProductsCount: { type: Number, required: true },
  totalEstimatedWeight: { type: Number, required: true },
  whatsappSent: { type: Boolean, default: false },
  tracking: {
    ip: { type: String, default: '' },
    device: { type: String, default: '' },
    browser: { type: String, default: '' }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
