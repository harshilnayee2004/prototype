import mongoose from 'mongoose';

const UserAnalyticsSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  sessionStart: { type: Date, default: Date.now },
  sessionEnd: { type: Date },
  pagesVisited: [{
    url: { type: String, required: true },
    visitedAt: { type: Date, default: Date.now }
  }],
  inquirySubmitted: { type: Boolean, default: false }
});

export default mongoose.models.UserAnalytics || mongoose.model('UserAnalytics', UserAnalyticsSchema);
