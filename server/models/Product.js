import mongoose from 'mongoose';

const priceSchema = new mongoose.Schema(
  {
    store: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: Number,
    discount: Number,
    url: String,
    shipping: String,
    delivery: String,
    rating: Number,
    inStock: { type: Boolean, default: true },
    lastUpdated: { type: Date, default: Date.now }
  },
  { _id: false }
);

const historySchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    store: String,
    price: Number
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true },
    image: String,
    brand: String,
    category: String,
    description: String,
    prices: [priceSchema],
    priceHistory: [historySchema],
    tags: [String]
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model('Product', productSchema);
