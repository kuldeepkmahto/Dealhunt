import { Link } from 'react-router-dom';
import { ExternalLink, GitCompare, Heart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/formatPrice.js';
import PriceChart from './PriceChart.jsx';
import StoreBadge from './StoreBadge.jsx';

export default function ProductCard({ product, view = 'grid', onWishlist }) {
  const bestDeal = product.bestDeal || product.prices?.[0];
  const horizontal = view === 'list';

  return (
    <motion.article
      layout
      className={`group rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-glass dark:border-white/10 dark:bg-white/5 ${
        horizontal ? 'grid gap-5 md:grid-cols-[220px,1fr]' : ''
      }`}
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden rounded-lg bg-slate-100 dark:bg-white/10">
        <img
          className={`w-full object-cover transition duration-300 group-hover:scale-105 ${
            horizontal ? 'h-52 md:h-full' : 'h-52'
          }`}
          src={product.image}
          alt={product.title}
        />
      </Link>

      <div className={`flex flex-col gap-4 ${horizontal ? 'mt-4 md:mt-0' : 'mt-4'}`}>
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-extrabold text-white">
              Best Deal
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-500">
              <Star size={15} fill="currentColor" />
              {product.rating}
            </span>
          </div>
          <Link to={`/product/${product.id}`} className="text-lg font-extrabold leading-snug hover:text-brand-600">
            {product.title}
          </Link>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{product.brand}</p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Lowest price</p>
            <p className="text-2xl font-black text-slate-950 dark:text-white">{formatPrice(product.lowestPrice)}</p>
            <p className="text-sm font-semibold text-emerald-600">{bestDeal?.discount || 0}% off</p>
          </div>
          <StoreBadge store={bestDeal?.store} />
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr,130px]">
          <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-950/50">
            <PriceChart data={product.priceHistory?.slice(-8) || []} compact />
          </div>
          <div className="space-y-2 text-xs">
            {product.prices?.slice(0, 3).map((price) => (
              <div key={`${price.store}-${price.price}`} className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-500 dark:text-slate-400">{price.store}</span>
                <span className="font-extrabold">{formatPrice(price.price)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[44px,1fr,1fr] gap-2">
          <button
            className="grid h-11 place-items-center rounded-md border border-slate-200 text-slate-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:text-slate-300"
            type="button"
            onClick={() => onWishlist?.(product.id)}
            title="Save to wishlist"
          >
            <Heart size={17} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-bold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950"
          >
            <GitCompare size={16} />
            Compare All
          </Link>
          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand-500 px-3 text-sm font-bold text-white transition hover:bg-brand-600"
            href={bestDeal?.url}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} />
            Go to Store
          </a>
        </div>
      </div>
    </motion.article>
  );
}
