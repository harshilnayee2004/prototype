import mongoose from 'mongoose';

const CategoryPermissionSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  categoryId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  approved: { 
    type: Boolean, 
    default: false 
  },
  requestedAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Compound unique index
CategoryPermissionSchema.index({ userId: 1, categoryId: 1 }, { unique: true });

export default mongoose.models.CategoryPermission || mongoose.model('CategoryPermission', CategoryPermissionSchema);
