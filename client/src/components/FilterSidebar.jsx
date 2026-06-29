import { SlidersHorizontal, Star } from 'lucide-react';

const stores = ['Amazon', 'Flipkart', 'Myntra', 'Meesho', 'Snapdeal', 'eBay'];

export default function FilterSidebar({ filters, onChange }) {
  function toggleStore(store) {
    const selected = new Set(filters.stores);
    if (selected.has(store)) selected.delete(store);
    else selected.add(store);
    onChange({ ...filters, stores: [...selected] });
  }

  return (
    <aside className="space-y-5 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase text-slate-500 dark:text-slate-300">
          <SlidersHorizontal size={16} />
          Filters
        </h2>
        <button
          className="text-xs font-bold text-brand-600 hover:text-brand-700"
          type="button"
          onClick={() =>
            onChange({
              minPrice: 0,
              maxPrice: 1500000,
              sortBy: 'price-asc',
              stores: [],
              rating: 0
            })
          }
        >
          Reset
        </button>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-bold">Sort by</span>
        <select
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-slate-950"
          value={filters.sortBy}
          onChange={(event) => onChange({ ...filters, sortBy: event.target.value })}
        >
          <option value="price-asc">Price low-high</option>
          <option value="popularity">Popularity</option>
          <option value="discount">Discount %</option>
        </select>
      </label>

      <div className="space-y-3">
        <span className="text-sm font-bold">Price range</span>
        <input
          className="w-full accent-brand-500"
          type="range"
          min="0"
          max="1500000"
          step="50000"
          value={filters.maxPrice}
          onChange={(event) => onChange({ ...filters, maxPrice: Number(event.target.value) })}
        />
        <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>INR 0</span>
          <span>Up to INR {Math.round(filters.maxPrice / 100000)}K</span>
        </div>
      </div>

      <div className="space-y-3">
        <span className="text-sm font-bold">Stores</span>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {stores.map((store) => (
            <label
              key={store}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold dark:border-white/10"
            >
              <input
                className="accent-brand-500"
                type="checkbox"
                checked={filters.stores.includes(store)}
                onChange={() => toggleStore(store)}
              />
              {store}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <span className="text-sm font-bold">Minimum rating</span>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map((rating) => (
            <button
              key={rating}
              className={`inline-flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-2 text-xs font-bold transition ${
                Number(filters.rating) === rating
                  ? 'bg-brand-500 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
              }`}
              type="button"
              onClick={() => onChange({ ...filters, rating })}
            >
              {rating === 0 ? 'Any' : rating}
              {rating > 0 && <Star size={12} />}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
