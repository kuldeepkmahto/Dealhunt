import usePriceAlert from '../hooks/usePriceAlert.js';
import useWishlist from '../hooks/useWishlist.js';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPrice } from '../utils/formatPrice.js';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const { items, loading } = useWishlist();
  const { alerts, loading: alertsLoading } = usePriceAlert();

  if (authLoading) {
    return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">Loading dashboard...</div>;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Dashboard</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        {user ? `Signed in as ${user.name || user.email}` : 'Sign in to personalize wishlist and alerts.'}
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">Wishlist</h2>
          {loading ? (
            <p className="mt-4 text-sm text-slate-500">Loading...</p>
          ) : items.length ? (
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">From {formatPrice(item.lowestPrice)}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No saved items yet.</p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">Active price alerts</h2>
          {alertsLoading ? (
            <p className="mt-4 text-sm text-slate-500">Loading...</p>
          ) : alerts.length ? (
            <div className="mt-4 space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                  <p className="font-bold">{alert.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Target {formatPrice(alert.targetPrice)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No active alerts yet.</p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">Search history</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {['headphones', 'iphone 15', 'running shoes'].map((query) => (
              <span
                key={query}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300"
              >
                {query}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-lg font-black">Profile settings</h2>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Demo preferences are local while MongoDB is not configured.
          </p>
        </div>
      </div>
    </section>
  );
}
