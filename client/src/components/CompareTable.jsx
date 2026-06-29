import { ExternalLink } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice.js';
import StoreBadge from './StoreBadge.jsx';

export default function CompareTable({ prices = [] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-white/10">
          <thead className="bg-slate-100 text-xs uppercase text-slate-500 dark:bg-white/10 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">Store</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Shipping</th>
              <th className="px-4 py-3">Delivery</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/10">
            {prices.map((price, index) => (
              <tr key={`${price.store}-${price.price}`} className={index === 0 ? 'bg-brand-50/80 dark:bg-brand-500/10' : ''}>
                <td className="px-4 py-4">
                  <StoreBadge store={price.store} />
                </td>
                <td className="px-4 py-4 font-extrabold text-slate-950 dark:text-white">
                  {formatPrice(price.price)}
                </td>
                <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{price.shipping}</td>
                <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{price.delivery}</td>
                <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{price.rating}</td>
                <td className="px-4 py-4">
                  <a
                    className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-3 py-2 text-xs font-bold text-white transition hover:bg-brand-600"
                    href={price.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Go to Store
                    <ExternalLink size={14} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
