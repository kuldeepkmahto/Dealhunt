import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  MousePointerClick,
  Search,
  ShieldCheck,
  Sparkles,
  Zap
} from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import { formatPrice } from '../utils/formatPrice.js';

const floatingCards = [
  {
    title: 'Sony WH-1000XM5',
    store: 'Amazon',
    price: 2999900,
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'Nike Pegasus 41',
    store: 'Myntra',
    price: 899900,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80'
  },
  {
    title: 'iPhone 15',
    store: 'Flipkart',
    price: 6499900,
    image:
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80'
  }
];

const steps = [
  { icon: Search, title: 'Search once', text: 'Type any product and DealHunt queries every source together.' },
  { icon: BadgeCheck, title: 'Compare clearly', text: 'See lowest price, store ratings, shipping, delivery, and history.' },
  { icon: MousePointerClick, title: 'Buy smarter', text: 'Open the best deal or save an alert for the next price drop.' }
];

const trending = ['wireless headphones', 'iphone 15', 'running shoes', 'smart watch', 'office backpack'];

const trustBadges = [
  { icon: ShieldCheck, label: 'Secure' },
  { icon: Zap, label: 'Fast' },
  { icon: Sparkles, label: 'Free' }
];

const stats = [
  { value: '120+', label: 'stores scanned' },
  { value: '3 sec', label: 'average search flow' },
  { value: '24/7', label: 'price alerts' }
];

const spotlight = [
  { title: 'Lowest price surfaced first', text: 'Rank deals by price, delivery, and confidence in one view.' },
  { title: 'Track before you buy', text: 'Save products and watch them for the right drop instead of guessing.' },
  { title: 'Jump straight to checkout', text: 'Open the best store immediately when the numbers look right.' }
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-transparent dark:border-white/10">
        <div className="absolute inset-0">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_28%,rgba(251,191,36,0.08),transparent_24%),linear-gradient(135deg,rgba(2,6,23,0.92),rgba(15,23,42,0.75)_45%,rgba(2,6,23,0.88))]" />

          {/* Background Image */}
          <img
            className="absolute inset-0 h-full w-full object-cover opacity-15"
            src="https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?auto=format&fit=crop&w=1600&q=80"
            alt=""
          />

          {/* Background Video */}
          <video
            className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?auto=format&fit=crop&w=1600&q=80"
          >
            <source
              src="https://media.istockphoto.com/id/1954855689/video/hands-home-and-tablet-screen-for-fashion-e-commerce-search-catalog-and-online-shopping-cart.mp4?s=mp4-640x640-is&k=20&c=b4ovFi8moY1QqvGhGQY5GjPyL8btQPd-zoEB2nNf8xU="
              type="video/mp4"
            />
          </video>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-slate-950/45" />

          {/* Left Fade */}
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent" />

          {/* Bottom Fade */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/70 to-transparent" />

          {/* Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.18),transparent_45%)]" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr,0.98fr] lg:items-center lg:px-8">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-sm font-bold text-brand-700 dark:text-brand-200">
              <Sparkles size={16} />
              Deal hunting, not tab hunting
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                Find the best deal before the scroll gets old.
              </h1>
            </div>

            <SearchBar />

            <div className="flex flex-wrap gap-3">
              <Link
                to="/search?q=wireless%20headphones"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950"
              >
                Start searching
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/alerts"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/60 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                <Bell size={16} />
                Set alert
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {stats.map(({ value, label }) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-white/70 p-4 backdrop-blur dark:border-white/10 dark:bg-white/5">
                  <p className="text-2xl font-black text-slate-950 dark:text-white">{value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {trustBadges.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-extrabold uppercase text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                >
                  <Icon size={14} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-[500px]">
            <div className="absolute inset-x-10 top-16 h-[360px] rounded-full bg-brand-500/5 blur-[5px]" />
            {floatingCards.map((card, index) => (
              <motion.div
                key={card.title}
                animate={{ y: [0, index % 2 ? 16 : -16, 0] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute w-[78%] max-w-sm rounded-2xl border border-slate-200/80 bg-white p-4 shadow-glass dark:border-white/10 dark:bg-slate-900 ${
                  index === 0 ? 'left-2 top-4' : index === 1 ? 'right-0 top-40' : 'bottom-6 left-14'
                }`}
              >
                <div className="grid grid-cols-[92px,1fr] gap-4">
                  <img className="h-24 rounded-xl object-cover" src={card.image} alt={card.title} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black">{card.title}</p>
                    <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{card.store}</p>
                    <p className="mt-3 text-xl font-black text-brand-600">{formatPrice(card.price)}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 right-4 max-w-xs rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-glass dark:border-white/10 dark:bg-slate-900/90"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">Deal spotlight</p>
              <p className="mt-3 text-lg font-black text-slate-950 dark:text-white">One search. Clear ranking. Fewer regrets.</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                The homepage is designed to push users into action fast: search, compare, save, and buy.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-500 text-white">
                <Icon size={20} />
              </div>
              <h2 className="mt-5 text-xl font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5 lg:grid-cols-3 lg:p-6">
          {spotlight.map(({ title, text }) => (
            <div key={title} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-950/60">
              <p className="text-sm font-black uppercase tracking-wide text-brand-600">Why it matters</p>
              <h2 className="mt-3 text-xl font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-normal text-brand-600">Trending searches</p>
              <h2 className="mt-2 text-2xl font-black">Popular deal hunts</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {trending.map((item) => (
                <Link
                  key={item}
                  className="rounded-full border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:text-slate-200"
                  to={`/search?q=${encodeURIComponent(item)}`}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span className="font-bold text-slate-800 dark:text-white">DealHunt</span>
        <div className="flex gap-4">
          <Link to="/search?q=headphones" className="hover:text-brand-600">
            Search
          </Link>
          <Link to="/dashboard" className="hover:text-brand-600">
            Dashboard
          </Link>
          <Link to="/alerts" className="hover:text-brand-600">
            Alerts
          </Link>
        </div>
      </footer>
    </>
  );
}
