import CountUp from 'react-countup';
import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext.jsx';

function StatsBar() {
  const { state } = useAppContext();

  const { total, top, strong, newSince } = useMemo(() => {
    const jobs = state.jobs || [];
    const topMatches = jobs.filter((j) => j.relevance_score >= 8);
    const strongMatches = jobs.filter(
      (j) => j.relevance_score >= 6.5 && j.relevance_score < 8
    );

    return {
      total: jobs.length,
      top: topMatches.length,
      strong: strongMatches.length,
      newSince: jobs.length // simplified placeholder
    };
  }, [state.jobs]);

  return (
    <div className="grid gap-3 md:grid-cols-4">
      <StatCard label="Total jobs" value={total} accent="text-sky-300" />
      <StatCard label="Top matches (≥ 8)" value={top} accent="text-emerald-300" />
      <StatCard
        label="Strong matches (6.5–8)"
        value={strong}
        accent="text-amber-300"
      />
      <StatCard label="New since last search" value={newSince} accent="text-violet-300" />
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className="glass-panel rounded-2xl px-4 py-3 flex flex-col gap-1">
      <span className="text-[11px] text-slate-400">{label}</span>
      <span className={`text-xl font-semibold ${accent}`}>
        <CountUp end={value} duration={0.8} />
      </span>
    </div>
  );
}

export default StatsBar;

