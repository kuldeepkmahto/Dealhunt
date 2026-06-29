import { getCache, setCache } from '../services/cacheService.js';
import { getProductById, searchProductsAcrossStores } from '../services/scraper.js';

export async function search(req, res, next) {
  try {
    const query = String(req.query.q || '').trim();
    const cacheKey = `search:${query.toLowerCase() || 'all'}`;
    const cached = await getCache(cacheKey);

    if (cached) {
      res.json({
        ...cached,
        meta: { ...cached.meta, cached: true }
      });
      return;
    }

    const products = await searchProductsAcrossStores(query);
    const payload = {
      products,
      meta: {
        total: products.length,
        query,
        cached: false,
        ttlSeconds: 600
      }
    };

    await setCache(cacheKey, payload, 600);
    res.json(payload);
  } catch (error) {
    next(error);
  }
}

export async function detail(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ product });
  } catch (error) {
    next(error);
  }
}

export async function history(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ history: product.priceHistory || [] });
  } catch (error) {
    next(error);
  }
}
