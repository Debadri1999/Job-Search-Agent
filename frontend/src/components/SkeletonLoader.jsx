function SkeletonLoader() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="glass-panel rounded-2xl p-4 animate-pulse space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="h-4 w-40 rounded bg-slate-700/80" />
            <div className="h-4 w-12 rounded bg-slate-700/80" />
          </div>
          <div className="h-3 w-32 rounded bg-slate-700/70" />
          <div className="h-3 w-full rounded bg-slate-700/70" />
          <div className="flex gap-2 mt-2">
            <div className="h-6 w-20 rounded-full bg-slate-700/80" />
            <div className="h-6 w-20 rounded-full bg-slate-700/80" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonLoader;

