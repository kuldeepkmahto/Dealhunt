export default function sortProducts(products, sortBy) {
  const items = [...products];

  if (sortBy === 'price-asc') {
    return items.sort((a, b) => a.lowestPrice - b.lowestPrice);
  }

  if (sortBy === 'popularity') {
    return items.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  if (sortBy === 'discount') {
    return items.sort((a, b) => (b.bestDeal?.discount || 0) - (a.bestDeal?.discount || 0));
  }

  return items;
}
