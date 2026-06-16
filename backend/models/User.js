import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  companyName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  mobile: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  gstNumber: { type: String, default: '' },
  businessType: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['Guest', 'Dealer', 'Admin'], 
    default: 'Guest' 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Approved', 'Rejected'], 
    default: 'Pending' 
  },
  tracking: {
    ip: { type: String, default: '' },
    device: { type: String, default: '' },
    browser: { type: String, default: '' },
    country: { type: String, default: 'India' },
    city: { type: String, default: '' },
    state: { type: String, default: '' }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
