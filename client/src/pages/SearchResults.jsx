import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid2X2, List } from 'lucide-react';
import FilterSidebar from '../components/FilterSidebar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import useSearch from '../hooks/useSearch.js';
import useWishlist from '../hooks/useWishlist.js';

const initialFilters = {
  minPrice: 0,
  maxPrice: 1500000,
  sortBy: 'price-asc',
  stores: [],
  rating: 0
};

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = useMemo(() => searchParams.get('q')?.trim() || '', [searchParams]);
  const [filters, setFilters] = useState(initialFilters);
  const [view, setView] = useState('grid');
  const { products, meta, loading, error } = useSearch(query, filters);
  const { add } = useWishlist();

  useEffect(() => {
    setFilters(initialFilters);
  }, [query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <div className="space-y-4 text-center">
          <p className="text-sm font-bold uppercase tracking-normal text-brand-600">Search</p>
          <h1 className="text-3xl font-black sm:text-4xl">{query || 'Search products'}</h1>
          <SearchBar defaultValue={query} compact />
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
          <FilterSidebar filters={filters} onChange={setFilters} />

          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
              <div>
                <span>{loading ? 'Loading results...' : `${meta?.total ?? products.length} matches`}</span>
                <span className="ml-2 text-slate-500 dark:text-slate-400">
                  {query ? `for "${query}"` : 'try a search term'}
                </span>
              </div>
              <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1 dark:bg-white/10">
                {[
                  { id: 'grid', icon: Grid2X2, label: 'Grid view' },
                  { id: 'list', icon: List, label: 'List view' }
                ].map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    className={`grid h-9 w-9 place-items-center rounded-md transition ${
                      view === id
                        ? 'bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-white'
                        : 'text-slate-500 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                    type="button"
                    onClick={() => setView(id)}
                    title={label}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-500/20 dark:bg-red-950/40 dark:text-red-200">
                {error}
              </div>
            )}

            {loading ? (
              <div className={view === 'grid' ? 'grid gap-5 md:grid-cols-2 xl:grid-cols-3' : 'grid gap-5'}>
                {Array.from({ length: 6 }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : products.length ? (
              <div className={view === 'grid' ? 'grid gap-5 md:grid-cols-2 xl:grid-cols-3' : 'grid gap-5'}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} view={view} onWishlist={add} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                No products matched your filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
