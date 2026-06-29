import { demoProducts } from '../data/demoProducts.js';
import { refreshTrackedProducts, searchProductsAcrossStores } from '../services/scraper.js';

export async function products(_req, res, next) {
  try {
    const liveProducts = await searchProductsAcrossStores('');
    res.json({ products: liveProducts, demoCount: demoProducts.length });
  } catch (error) {
    next(error);
  }
}

export async function scrape(req, res, next) {
  try {
    const productIds = Array.isArray(req.body.productIds) ? req.body.productIds : [];
    const products = await refreshTrackedProducts(productIds);
    res.json({
      ok: true,
      refreshed: products.length,
      products
    });
  } catch (error) {
    next(error);
  }
}
