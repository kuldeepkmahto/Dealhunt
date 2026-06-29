import { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice.js';

export default function PriceAlertModal({ product, open, onClose, onSubmit }) {
  const [targetPrice, setTargetPrice] = useState(() => Math.max(product?.lowestPrice - 100000, 100000));
  const [email, setEmail] = useState('');

  if (!open || !product) return null;

  async function submit(event) {
    event.preventDefault();
    await onSubmit({
      productId: product.id,
      targetPrice: Number(targetPrice),
      email
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 px-4 backdrop-blur-sm">
      <form
        className="w-full max-w-md rounded-lg border border-white/10 bg-white p-5 shadow-glass dark:bg-slate-900"
        onSubmit={submit}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-brand-600">Price alert</p>
            <h2 className="mt-1 text-xl font-black">{product.title}</h2>
          </div>
          <button
            className="grid h-9 w-9 place-items-center rounded-md bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-200"
            type="button"
            onClick={onClose}
            title="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-bold">Target price</span>
            <input
              className="w-full accent-brand-500"
              type="range"
              min="100000"
              max={product.lowestPrice}
              step="25000"
              value={targetPrice}
              onChange={(event) => setTargetPrice(event.target.value)}
            />
            <span className="block text-2xl font-black text-brand-600">{formatPrice(targetPrice)}</span>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-bold">Email</span>
            <input
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-3 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-slate-950"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
        </div>

        <button
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-500 px-4 py-3 font-extrabold text-white transition hover:bg-brand-600"
          type="submit"
        >
          <Bell size={18} />
          Set Alert
        </button>
      </form>
    </div>
  );
}
