import axios from 'axios';
import { demoProducts, stores } from '../data/demoProducts.js';
import { mergeSourceResults, normalizeProduct } from './priceNormalizer.js';

export async function searchProductsAcrossStores(query = '') {
  const normalizedQuery = query.trim().toLowerCase();

  if (process.env.RAPIDAPI_KEY) {
    const apiResults = await fetchRapidApiProducts(normalizedQuery);
    if (apiResults.length) return apiResults.map(normalizeProduct);
  }

  const sourceResults = await Promise.all(stores.map((store) => fetchMockStore(store, normalizedQuery)));
  return mergeSourceResults(sourceResults);
}

export async function getProductById(id) {
  const products = await searchProductsAcrossStores('');
  return products.find((product) => product.id === id || product.slug === id);
}

export async function refreshTrackedProducts(productIds = []) {
  const products = await searchProductsAcrossStores('');
  if (!productIds.length) return products;
  return products.filter((product) => productIds.includes(product.id));
}

async function fetchMockStore(store, query) {
  await sleep(20);

  return demoProducts
    .filter((product) => matchesQuery(product, query))
    .map((product) => ({
      ...product,
      prices: product.prices.filter((price) => price.store === store)
    }))
    .filter((product) => product.prices.length);
}

async function fetchRapidApiProducts(query) {
  try {
    const response = await axios.get('https://real-time-product-search.p.rapidapi.com/search-v2', {
      params: {
        q: query || 'headphones',
        country: 'in',
        language: 'en'
      },
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': process.env.RAPIDAPI_HOST || 'real-time-product-search.p.rapidapi.com'
      },
      timeout: 7000
    });

    const products = response.data?.data?.products || response.data?.products || [];
    return products.slice(0, 12).map((item, index) =>
      normalizeProduct({
        id: item.product_id || `rapid-${index}`,
        title: item.product_title || item.title,
        image: item.product_photos?.[0] || item.thumbnail || item.image,
        brand: item.product_brand || 'Marketplace',
        category: item.product_category || 'Shopping',
        rating: Number(item.product_rating || item.rating || 4.2),
        prices: [
          {
            store: item.offer?.store_name || item.source || 'RapidAPI',
            price: toPaise(item.offer?.price || item.price || item.typical_price_range?.[0]),
            originalPrice: toPaise(item.offer?.original_price || item.original_price || item.price),
            url: item.offer?.offer_page_url || item.product_page_url || item.url || 'https://example.com',
            shipping: item.offer?.shipping || 'Varies',
            delivery: item.offer?.delivery || 'Varies',
            rating: Number(item.product_rating || item.rating || 4.2),
            inStock: true
          }
        ]
      })
    );
  } catch (error) {
    console.warn(`RapidAPI lookup failed, using demo data: ${error.message}`);
    return [];
  }
}

function matchesQuery(product, query) {
  if (!query) return true;
  const haystack = [product.title, product.brand, product.category, ...(product.tags || [])]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

function toPaise(value) {
  if (typeof value === 'number') return Math.round(value * 100);
  const numeric = Number(String(value || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(numeric) && numeric > 0 ? Math.round(numeric * 100) : 0;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
