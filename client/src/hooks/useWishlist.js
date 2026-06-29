import { useEffect, useState } from 'react';
import api from '../lib/api.js';

export default function useWishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/api/wishlist')
      .then(({ data }) => setItems(data.items || []))
      .finally(() => setLoading(false));
  }, []);

  async function add(productId) {
    const { data } = await api.post('/api/wishlist/add', { productId });
    setItems(data.items || []);
  }

  return { items, loading, add };
}
