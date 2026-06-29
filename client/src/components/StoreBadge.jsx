const storeColors = {
  Amazon: 'bg-amber-500',
  Flipkart: 'bg-sky-500',
  Myntra: 'bg-pink-500',
  Meesho: 'bg-fuchsia-500',
  Snapdeal: 'bg-red-500',
  eBay: 'bg-emerald-500',
  'Google Shopping': 'bg-blue-500'
};

export default function StoreBadge({ store }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
      <span className={`h-2 w-2 rounded-full ${storeColors[store] || 'bg-slate-400'}`} />
      {store}
    </span>
  );
}
