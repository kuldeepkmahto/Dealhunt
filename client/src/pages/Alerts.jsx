import { useState } from 'react';
import usePriceAlert from '../hooks/usePriceAlert.js';
import { formatPrice } from '../utils/formatPrice.js';

export default function Alerts() {
  const { alerts, loading, createAlert } = usePriceAlert();
  const [productId, setProductId] = useState('sony-wh-1000xm5');
  const [targetPrice, setTargetPrice] = useState('2500000');
  const [email, setEmail] = useState('demo@dealhunt.local');

  async function handleSubmit(event) {
    event.preventDefault();
    await createAlert({ productId, targetPrice: Number(targetPrice), email });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Price Alerts</h1>
      <form
        className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5 lg:grid-cols-[1fr,1fr,1fr,auto]"
        onSubmit={handleSubmit}
      >
        <select
          className="rounded-lg border border-slate-200 bg-transparent px-4 py-3 dark:border-white/10"
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
        >
          <option value="sony-wh-1000xm5">Sony WH-1000XM5</option>
          <option value="apple-iphone-15">iPhone 15</option>
          <option value="samsung-galaxy-watch6">Galaxy Watch6</option>
          <option value="nike-pegasus-41">Nike Pegasus 41</option>
        </select>
        <input
          className="rounded-lg border border-slate-200 bg-transparent px-4 py-3 dark:border-white/10"
          value={targetPrice}
          onChange={(event) => setTargetPrice(event.target.value)}
          placeholder="Target price in paise"
        />
        <input
          className="rounded-lg border border-slate-200 bg-transparent px-4 py-3 dark:border-white/10"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950"
        >
          Set alert
        </button>
      </form>

      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
        <h2 className="text-lg font-black">Active alerts</h2>
        {loading ? (
          <p className="mt-4 text-sm text-slate-500">Loading...</p>
        ) : alerts.length ? (
          <div className="mt-4 space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="font-bold">{alert.title || `Product ${alert.productId}`}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Target {formatPrice(alert.targetPrice)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No alerts configured yet.</p>
        )}
      </div>
    </section>
  );
}
