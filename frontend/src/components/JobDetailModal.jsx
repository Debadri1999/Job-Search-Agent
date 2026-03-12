import { X, ExternalLink } from 'lucide-react';
import SkillsOverlap from './SkillsOverlap.jsx';

function JobDetailModal({ job, onClose }) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 px-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl glass-panel">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div className="space-y-1">
            <div className="text-xs text-slate-400">
              {job.company} • {job.location}
            </div>
            <h2 className="text-sm font-semibold text-slate-50">
              {job.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-800/80 p-1.5 text-slate-300 hover:bg-slate-700 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 overflow-y-auto max-h-[70vh] scrollbar-thin">
          <div className="space-y-2 text-[11px] text-slate-300">
            <div className="font-semibold text-slate-100">Match reasoning</div>
            <p>{job.match_reasoning}</p>
          </div>

          <SkillsOverlap
            matched={job.matched_skills}
            missing={job.missing_skills}
          />

          <div className="space-y-2 text-[11px] text-slate-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-100">
                Full job description
              </span>
              {job.best_resume_match && (
                <span className="rounded-full border border-violet-400/40 bg-violet-500/10 px-2 py-0.5 text-[10px] text-violet-200">
                  Best with {job.best_resume_match.replace('_', ' ')} resume
                </span>
              )}
            </div>
            <p className="whitespace-pre-wrap text-[11px] leading-relaxed">
              {job.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 px-5 py-3">
          <span className="text-[11px] text-slate-400">
            Visa assessment:{' '}
            <span className="font-medium text-slate-200">
              {job.visa_risk || 'unknown'}
            </span>
          </span>
          <a
            href={job.apply_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-electric px-3 py-1.5 text-[11px] font-semibold text-white shadow shadow-blue-500/40 hover:bg-blue-500 transition"
          >
            <ExternalLink className="h-3 w-3" />
            Apply on site →
          </a>
        </div>
      </div>
    </div>
  );
}

export default JobDetailModal;

