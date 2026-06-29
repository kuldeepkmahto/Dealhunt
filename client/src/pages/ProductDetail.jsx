import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bell, Heart } from 'lucide-react';
import CompareTable from '../components/CompareTable.jsx';
import PriceAlertModal from '../components/PriceAlertModal.jsx';
import PriceChart from '../components/PriceChart.jsx';
import StoreBadge from '../components/StoreBadge.jsx';
import api, { getPriceHistory, getProduct } from '../lib/api.js';
import { formatPrice } from '../utils/formatPrice.js';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [alertOpen, setAlertOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    Promise.all([getProduct(id), getPriceHistory(id)])
      .then(([productData, historyData]) => {
        if (!mounted) return;
        setProduct(productData.product);
        setHistory(historyData.history || []);
      })
      .catch((err) => {
        if (mounted) setError(err.response?.data?.message || 'Could not load product details.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  async function addToWishlist() {
    await api.post('/api/wishlist/add', { productId: id });
  }

  async function createAlert(payload) {
    await api.post('/api/alerts/set', payload);
  }

  if (loading) {
    return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">Loading product...</div>;
  }

  if (error) {
    return <div className="mx-auto max-w-7xl px-4 py-12 text-red-600 sm:px-6 lg:px-8">{error}</div>;
  }

  if (!product) {
    return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">Product not found.</div>;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link to="/search" className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700">
        <ArrowLeft size={16} />
        Back to search
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr,1.05fr] lg:items-start">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5">
            <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[product.image, product.image, product.image].map((image, index) => (
              <img
                key={index}
                className="h-24 rounded-lg border border-slate-200 object-cover dark:border-white/10"
                src={image}
                alt={`${product.title} view ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-normal text-brand-600">{product.brand}</p>
            <h1 className="text-4xl font-black tracking-normal">{product.title}</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">{product.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <StoreBadge store={product.bestDeal?.store} />
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-sm font-bold text-white">
              Best deal: {product.bestDeal?.discount || 0}% off
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-bold uppercase tracking-normal text-slate-500">Lowest price</p>
            <p className="mt-1 text-4xl font-black">{formatPrice(product.lowestPrice)}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={addToWishlist}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950"
              >
                <Heart size={16} />
                Save to wishlist
              </button>
              <button
                type="button"
                onClick={() => setAlertOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 dark:border-white/10 dark:text-slate-200"
              >
                <Bell size={16} />
                Set price alert
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
            <h2 className="text-lg font-black">Price history</h2>
            <div className="mt-4">
              <PriceChart data={history} />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-black">Complete comparison</h2>
            <CompareTable prices={product.prices || []} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">Similar products</h2>
          <div className="mt-4 grid gap-3">
            {['Wireless earbuds', 'Bluetooth speaker', 'Travel case'].map((item) => (
              <Link
                key={item}
                className="rounded-lg bg-slate-50 p-4 text-sm font-bold hover:text-brand-600 dark:bg-slate-950/60"
                to={`/search?q=${encodeURIComponent(item)}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">User reviews</h2>
          <div className="mt-4 space-y-3">
            {[
              'Price history helped me wait two days and save more.',
              'The store comparison is clean enough to make a quick call.'
            ].map((review) => (
              <p key={review} className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                {review}
              </p>
            ))}
          </div>
        </section>
      </div>

      <PriceAlertModal
        product={product}
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        onSubmit={createAlert}
      />
    </section>
  );
}
