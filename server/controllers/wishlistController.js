import { getProductById } from '../services/scraper.js';

const wishlists = new Map();

export async function addToWishlist(req, res, next) {
  try {
    const userKey = getUserKey(req);
    const productId = String(req.body.productId || '');
    const product = await getProductById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const items = new Set(wishlists.get(userKey) || []);
    items.add(product.id);
    wishlists.set(userKey, [...items]);

    res.json({ items: await hydrateWishlist(userKey) });
  } catch (error) {
    next(error);
  }
}

export async function getWishlist(req, res, next) {
  try {
    res.json({ items: await hydrateWishlist(getUserKey(req)) });
  } catch (error) {
    next(error);
  }
}

export function getAllWishlistProductIds() {
  return [...new Set([...wishlists.values()].flat())];
}

async function hydrateWishlist(userKey) {
  const ids = wishlists.get(userKey) || [];
  const products = await Promise.all(ids.map((id) => getProductById(id)));
  return products.filter(Boolean);
}

function getUserKey(req) {
  return req.user?.id || 'demo-session';
}
