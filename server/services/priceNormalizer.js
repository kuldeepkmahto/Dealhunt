import slugify from 'slugify';

export function normalizeProduct(product) {
  const prices = [...(product.prices || [])]
    .map((price) => ({
      shipping: 'Varies',
      delivery: 'Varies',
      rating: product.rating || 4,
      inStock: true,
      originalPrice: price.originalPrice || price.price,
      discount: calculateDiscount(price.originalPrice, price.price),
      lastUpdated: new Date().toISOString(),
      ...price
    }))
    .sort((a, b) => a.price - b.price);

  const lowestPrice = prices[0]?.price || 0;
  const highestPrice = prices[prices.length - 1]?.price || 0;

  return {
    id: product.id || slugify(product.title, { lower: true, strict: true }),
    slug: product.slug || slugify(product.title, { lower: true, strict: true }),
    title: product.title,
    image: product.image,
    brand: product.brand || 'Unknown',
    category: product.category || 'General',
    description: product.description || '',
    rating: product.rating || prices[0]?.rating || 4,
    popularity: product.popularity || 50,
    tags: product.tags || [],
    prices,
    priceHistory: product.priceHistory || [],
    lowestPrice,
    highestPrice,
    bestDeal: prices[0] || null
  };
}

export function mergeSourceResults(results) {
  const grouped = new Map();

  for (const item of results.flat()) {
    const existing = grouped.get(item.id);
    if (!existing) {
      grouped.set(item.id, { ...item, prices: [...item.prices] });
      continue;
    }
    existing.prices.push(...item.prices);
  }

  return [...grouped.values()].map(normalizeProduct);
}

function calculateDiscount(originalPrice, price) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
