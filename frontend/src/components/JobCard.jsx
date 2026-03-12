import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { formatLocation, formatPostedAgo, formatScore, scoreColor } from '../utils/formatters.js';

function JobCard({ job, onView }) {
  return (
    <article className="glass-panel rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-[11px] text-slate-200">
              #{job.rank}
            </span>
            <span className="font-medium text-slate-100">{job.title}</span>
          </div>
          <div className="text-[11px] text-slate-400">
            {job.company} • {formatLocation(job.location)}
          </div>
          <div className="text-[11px] text-slate-500">
            Posted: {formatPostedAgo(job.posted_ago)}
          </div>
        </div>
        <div className="text-right space-y-1">
          <div className={`text-lg font-semibold ${scoreColor(job.relevance_score)}`}>
            {formatScore(job.relevance_score)}
          </div>
          <div className="h-1.5 w-20 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-400"
              style={{ width: `${Math.min(100, (job.relevance_score / 10) * 100)}%` }}
            />
          </div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wide">
            Match score
          </div>
        </div>
      </div>

      {job.match_reasoning && (
        <p className="text-[11px] text-slate-300 line-clamp-2">
          “{job.match_reasoning}”
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 text-[10px]">
        {job.visa_risk && (
          <span className="rounded-full border border-sky-400/40 bg-sky-400/10 px-2 py-0.5 text-sky-200">
            {job.visa_risk === 'low' ? 'OPT Friendly' : `Visa: ${job.visa_risk}`}
          </span>
        )}
        {job.employment_type && (
          <span className="rounded-full border border-slate-500/40 bg-slate-700/40 px-2 py-0.5 text-slate-200">
            {job.employment_type}
          </span>
        )}
        {job.is_remote && (
          <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-emerald-200">
            Remote
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => onView(job)}
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-slate-100 hover:bg-white/10 transition"
        >
          <ArrowUpRight className="h-3 w-3" />
          View details
        </button>
        <a
          href={job.apply_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-electric px-3 py-1.5 text-[11px] font-semibold text-white shadow shadow-blue-500/40 hover:bg-blue-500 transition"
        >
          <ExternalLink className="h-3 w-3" />
          Apply now →
        </a>
      </div>
    </article>
  );
}

export default JobCard;

