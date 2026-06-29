import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function searchProducts(query, filters = {}) {
  const { data } = await api.get('/api/search', {
    params: { q: query, ...filters }
  });
  return data;
}

export async function getProduct(id) {
  const { data } = await api.get(`/api/product/${id}`);
  return data;
}

export async function getPriceHistory(id) {
  const { data } = await api.get(`/api/product/${id}/history`);
  return data;
}

export default api;
