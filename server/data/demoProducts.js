import slugify from 'slugify';

const storeDefaults = {
  Amazon: { shipping: 'Free', delivery: '2 days', rating: 4.7 },
  Flipkart: { shipping: 'Free', delivery: '3 days', rating: 4.5 },
  Myntra: { shipping: 'INR 49', delivery: '4 days', rating: 4.4 },
  Meesho: { shipping: 'INR 79', delivery: '5 days', rating: 4.1 },
  Snapdeal: { shipping: 'INR 59', delivery: '4 days', rating: 4.0 },
  eBay: { shipping: 'INR 149', delivery: '7 days', rating: 4.2 },
  'Google Shopping': { shipping: 'Varies', delivery: 'Varies', rating: 4.3 }
};

export const demoProducts = [
  createProduct({
    id: 'sony-wh-1000xm5',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    brand: 'Sony',
    category: 'Audio',
    rating: 4.8,
    popularity: 98,
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1200&q=80',
    description:
      'Premium noise cancelling headphones with rich audio, multipoint pairing, and all-day battery life.',
    tags: ['headphones', 'wireless', 'audio', 'sony'],
    prices: [
      { store: 'Amazon', price: 2999900, originalPrice: 3999900, url: 'https://example.com/sony-amazon' },
      { store: 'Flipkart', price: 3099000, originalPrice: 3999900, url: 'https://example.com/sony-flipkart' },
      { store: 'eBay', price: 3150000, originalPrice: 3899900, url: 'https://example.com/sony-ebay' }
    ]
  }),
  createProduct({
    id: 'nike-pegasus-41',
    title: 'Nike Pegasus 41 Running Shoes',
    brand: 'Nike',
    category: 'Footwear',
    rating: 4.6,
    popularity: 91,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    description:
      'Responsive everyday running shoes with breathable mesh and durable road traction.',
    tags: ['running shoes', 'sneakers', 'nike', 'fitness'],
    prices: [
      { store: 'Myntra', price: 899900, originalPrice: 1299900, url: 'https://example.com/nike-myntra' },
      { store: 'Amazon', price: 929900, originalPrice: 1279900, url: 'https://example.com/nike-amazon' },
      { store: 'Flipkart', price: 949900, originalPrice: 1299900, url: 'https://example.com/nike-flipkart' }
    ]
  }),
  createProduct({
    id: 'samsung-galaxy-watch6',
    title: 'Samsung Galaxy Watch6',
    brand: 'Samsung',
    category: 'Wearables',
    rating: 4.7,
    popularity: 87,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    description:
      'Polished smartwatch with AMOLED display, health tracking, sleep coaching, and Android integration.',
    tags: ['smart watch', 'wearable', 'samsung', 'fitness'],
    prices: [
      { store: 'Amazon', price: 2199900, originalPrice: 2699900, url: 'https://example.com/watch-amazon' },
      { store: 'Flipkart', price: 2275000, originalPrice: 2699900, url: 'https://example.com/watch-flipkart' },
      { store: 'Snapdeal', price: 2319900, originalPrice: 2699900, url: 'https://example.com/watch-snapdeal' }
    ]
  }),
  createProduct({
    id: 'american-tourister-backpack',
    title: 'American Tourister Urban Backpack',
    brand: 'American Tourister',
    category: 'Bags',
    rating: 4.4,
    popularity: 82,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
    description:
      'Lightweight office and college backpack with laptop storage, bottle pockets, and rain-ready fabric.',
    tags: ['backpack', 'office bag', 'laptop bag'],
    prices: [
      { store: 'Amazon', price: 189900, originalPrice: 299900, url: 'https://example.com/backpack-amazon' },
      { store: 'Meesho', price: 174900, originalPrice: 279900, url: 'https://example.com/backpack-meesho' },
      { store: 'Flipkart', price: 199900, originalPrice: 299900, url: 'https://example.com/backpack-flipkart' }
    ]
  }),
  createProduct({
    id: 'apple-iphone-15',
    title: 'Apple iPhone 15 128GB',
    brand: 'Apple',
    category: 'Mobiles',
    rating: 4.8,
    popularity: 96,
    image:
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80',
    description:
      'A16 Bionic smartphone with Dynamic Island, advanced dual camera system, and USB-C charging.',
    tags: ['phone', 'iphone', 'apple', 'mobile'],
    prices: [
      { store: 'Amazon', price: 6599900, originalPrice: 7990000, url: 'https://example.com/iphone-amazon' },
      { store: 'Flipkart', price: 6499900, originalPrice: 7990000, url: 'https://example.com/iphone-flipkart' },
      { store: 'Google Shopping', price: 6699900, originalPrice: 7990000, url: 'https://example.com/iphone-google' }
    ]
  }),
  createProduct({
    id: 'boat-storm-call-3',
    title: 'boAt Storm Call 3 Smartwatch',
    brand: 'boAt',
    category: 'Wearables',
    rating: 4.2,
    popularity: 78,
    image:
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=80',
    description:
      'Budget smartwatch with Bluetooth calling, bright display, activity tracking, and long battery life.',
    tags: ['smart watch', 'boat', 'budget', 'wearable'],
    prices: [
      { store: 'Amazon', price: 149900, originalPrice: 599900, url: 'https://example.com/boat-amazon' },
      { store: 'Flipkart', price: 159900, originalPrice: 599900, url: 'https://example.com/boat-flipkart' },
      { store: 'Meesho', price: 139900, originalPrice: 549900, url: 'https://example.com/boat-meesho' }
    ]
  })
];

export const stores = Object.keys(storeDefaults);

export function findDemoProduct(id) {
  return demoProducts.find((product) => product.id === id || product.slug === id);
}

function createProduct(input) {
  const slug = slugify(input.title, { lower: true, strict: true });
  const prices = input.prices
    .map((price) => ({
      ...storeDefaults[price.store],
      ...price,
      discount: calculateDiscount(price.originalPrice, price.price),
      inStock: price.inStock ?? true,
      lastUpdated: new Date().toISOString()
    }))
    .sort((a, b) => a.price - b.price);

  return {
    ...input,
    slug,
    prices,
    lowestPrice: prices[0].price,
    highestPrice: prices[prices.length - 1].price,
    bestDeal: prices[0],
    priceHistory: makeHistory(prices[0].price, prices[0].store)
  };
}

function calculateDiscount(originalPrice, price) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function makeHistory(currentPrice, store) {
  const today = new Date();
  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (29 - index));
    const wave = Math.sin(index / 2.7) * 45000;
    const drift = (29 - index) * 8500;
    return {
      date: date.toISOString().slice(5, 10),
      store,
      price: Math.max(50000, Math.round(currentPrice + drift + wave))
    };
  });
}
