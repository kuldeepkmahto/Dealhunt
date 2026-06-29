export default function SkeletonCard() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
      <div className="h-44 animate-pulse rounded-lg bg-slate-200 dark:bg-white/10" />
      <div className="mt-4 h-4 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
      <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="h-10 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
        <div className="h-10 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
      </div>
    </div>
  );
}
