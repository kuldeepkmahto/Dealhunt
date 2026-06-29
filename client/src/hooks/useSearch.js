import { useEffect, useMemo, useState } from 'react';
import { searchProducts } from '../lib/api.js';
import sortProducts from '../utils/sortProducts.js';

export default function useSearch(query, filters) {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(Boolean(query));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    setLoading(true);
    setError('');

    searchProducts(query, filters)
      .then((data) => {
        setProducts(data.products || []);
        setMeta(data.meta || null);
      })
      .catch((err) => {
        if (err.name !== 'CanceledError') {
          setError(err.response?.data?.message || 'Could not load products right now.');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query, filters?.stores, filters?.rating, filters?.minPrice, filters?.maxPrice]);

  const filteredProducts = useMemo(() => {
    let results = [...products];

    if (filters?.stores?.length) {
      results = results.filter((product) =>
        product.prices?.some((price) => filters.stores.includes(price.store))
      );
    }

    if (filters?.rating) {
      results = results.filter((product) => (product.rating || 0) >= Number(filters.rating));
    }

    if (filters?.minPrice) {
      results = results.filter((product) => product.lowestPrice >= Number(filters.minPrice));
    }

    if (filters?.maxPrice) {
      results = results.filter((product) => product.lowestPrice <= Number(filters.maxPrice));
    }

    return sortProducts(results, filters?.sortBy);
  }, [products, filters]);

  return { products: filteredProducts, meta, loading, error };
}
