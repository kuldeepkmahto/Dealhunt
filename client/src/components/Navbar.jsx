import { Link, NavLink } from 'react-router-dom';
import { Heart, LayoutDashboard, LogOut, Moon, Search, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const navItems = [
  { to: '/search?q=headphones', label: 'Search', icon: Search },
  { to: '/alerts', label: 'Alerts', icon: Heart },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 font-black text-white">
            D
          </span>
          <span className="text-xl font-extrabold tracking-normal">DealHunt</span>
        </Link>

        <div className="hidden items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-white/10 md:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-white text-brand-600 shadow-sm dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:text-slate-200"
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <button
              className="grid h-10 w-10 place-items-center rounded-lg bg-slate-900 text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950"
              type="button"
              onClick={logout}
              title="Log out"
            >
              <LogOut size={18} />
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
