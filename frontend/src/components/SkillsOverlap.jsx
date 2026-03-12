function SkillsOverlap({ matched = [], missing = [] }) {
  if (!matched.length && !missing.length) return null;

  return (
    <div className="space-y-2 text-[11px]">
      <div className="flex gap-2">
        <span className="text-slate-400">Matched:</span>
        <div className="flex flex-wrap gap-1">
          {matched.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-emerald-400/10 border border-emerald-400/40 px-2 py-0.5 text-emerald-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <span className="text-slate-400">Gaps:</span>
        <div className="flex flex-wrap gap-1">
          {missing.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-rose-400/5 border border-rose-400/30 px-2 py-0.5 text-rose-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillsOverlap;

