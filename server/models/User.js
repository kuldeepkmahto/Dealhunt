import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    productId: String,
    targetPrice: Number,
    notified: { type: Boolean, default: false }
  },
  { _id: true }
);

const searchHistorySchema = new mongoose.Schema(
  {
    query: String,
    date: { type: Date, default: Date.now }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: String,
    googleId: String,
    wishlist: [String],
    alerts: [alertSchema],
    searchHistory: [searchHistorySchema]
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', userSchema);
