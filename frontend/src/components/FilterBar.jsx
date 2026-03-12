import { Filter, SlidersHorizontal } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';

const ROLE_OPTIONS = [
  'Analytics Engineer',
  'Applied Data Scientist',
  'Data Engineer',
  'ML Engineer',
  'BI Engineer',
  'MLOps Engineer'
];

function FilterBar() {
  const { state, setSettings } = useAppContext();

  const toggleRole = (role) => {
    const current = state.settings.roleFilters || [];
    const exists = current.includes(role);
    const next = exists
      ? current.filter((r) => r !== role)
      : [...current, role];
    setSettings({ roleFilters: next });
  };

  return (
    <div className="glass-panel rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3 text-[11px]">
      <div className="inline-flex items-center gap-1 text-slate-300">
        <Filter className="h-3 w-3" />
        <span className="font-medium">Filters</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {ROLE_OPTIONS.map((role) => {
          const active = state.settings.roleFilters?.includes(role);
          return (
            <button
              key={role}
              type="button"
              onClick={() => toggleRole(role)}
              className={`rounded-full border px-2 py-0.5 ${
                active
                  ? 'border-electric bg-electric/20 text-sky-100'
                  : 'border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              {role}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <SlidersHorizontal className="h-3 w-3 text-slate-400" />
        <label className="flex items-center gap-2 text-slate-300">
          <span>Min score</span>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={state.settings.minScore}
            onChange={(e) =>
              setSettings({ minScore: parseFloat(e.target.value) })
            }
            className="h-1 w-24 accent-electric"
          />
          <span className="w-7 text-right text-xs">
            {state.settings.minScore.toFixed(1)}
          </span>
        </label>

        <label className="inline-flex items-center gap-1 text-slate-300">
          <input
            type="checkbox"
            checked={state.settings.remoteOnly}
            onChange={(e) => setSettings({ remoteOnly: e.target.checked })}
            className="h-3 w-3 rounded border-slate-500 bg-slate-900 text-electric"
          />
          <span>Remote only</span>
        </label>
      </div>
    </div>
  );
}

export default FilterBar;

