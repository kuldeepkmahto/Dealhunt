import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';

const suggestions = ['wireless headphones', 'running shoes', 'smart watch', 'office backpack'];

export default function SearchBar({ defaultValue = '', compact = false }) {
  const [query, setQuery] = useState(defaultValue);
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className={compact ? 'w-full' : 'mx-auto w-full max-w-3xl'}>
      <form className="glass flex items-center gap-3 rounded-lg p-2" onSubmit={submit}>
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-brand-500 text-white">
          <Search size={20} />
        </div>
        <input
          className="min-w-0 flex-1 bg-transparent px-1 text-base font-semibold outline-none placeholder:text-slate-400"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search phones, shoes, watches..."
        />
        <button
          className="rounded-md bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-100"
          type="submit"
        >
          Hunt
        </button>
      </form>

      {!compact && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-300"
              type="button"
              onClick={() => {
                setQuery(suggestion);
                navigate(`/search?q=${encodeURIComponent(suggestion)}`);
              }}
            >
              <Sparkles size={13} />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
