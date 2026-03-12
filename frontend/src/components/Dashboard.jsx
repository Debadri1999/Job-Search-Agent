import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import { useJobSearch } from '../hooks/useJobSearch.js';
import StatsBar from './StatsBar.jsx';
import FilterBar from './FilterBar.jsx';
import SearchButton from './SearchButton.jsx';
import ProgressSteps from './ProgressSteps.jsx';
import SkeletonLoader from './SkeletonLoader.jsx';
import JobCard from './JobCard.jsx';
import JobDetailModal from './JobDetailModal.jsx';
import EmailPreview from './EmailPreview.jsx';

function Dashboard() {
  const { state } = useAppContext();
  const { runSearch, sendEmail, progressStep, progressMessage } =
    useJobSearch();
  const [selectedJob, setSelectedJob] = useState(null);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);

  const filteredJobs = state.jobs
    .filter((job) => {
      if (state.settings.remoteOnly && !job.is_remote) return false;
      if (
        state.settings.roleFilters?.length &&
        !state.settings.roleFilters.some((role) =>
          (job.title || '').toLowerCase().includes(role.toLowerCase())
        )
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => b.relevance_score - a.relevance_score);

  const handleSendEmail = async () => {
    try {
      setSendingEmail(true);
      setEmailStatus(null);
      const res = await sendEmail();
      if (res.status === 'sent') {
        setEmailStatus('Digest sent to your inbox.');
      } else if (res.html_download) {
        setEmailStatus('Email not configured. HTML downloaded instead.');
      } else {
        setEmailStatus('Unable to send email. Check backend logs.');
      }
    } catch {
      setEmailStatus('Failed to send email.');
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-base font-heading font-semibold text-slate-50">
            Job dashboard
          </h1>
          <p className="text-[11px] text-slate-400">
            Search new postings from the last 24 hours and track your best
            matches.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SearchButton onClick={runSearch} loading={state.loading} />
          <button
            type="button"
            onClick={handleSendEmail}
            disabled={sendingEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-100 hover:bg-white/10 transition disabled:opacity-60"
          >
            <Mail className="h-4 w-4" />
            {sendingEmail ? 'Sending…' : 'Email Digest'}
          </button>
        </div>
      </div>

      <StatsBar />
      <FilterBar />
      <ProgressSteps activeStep={progressStep} message={progressMessage} />

      {state.loading ? (
        <SkeletonLoader />
      ) : (
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-3">
            {filteredJobs.length === 0 ? (
              <div className="glass-panel rounded-2xl p-4 text-xs text-slate-300">
                No jobs to display yet. Click{' '}
                <span className="font-semibold text-sky-200">
                  Get My Jobs
                </span>{' '}
                to run your first search. In demo mode, you&apos;ll see
                realistic sample data even without API keys.
              </div>
            ) : (
              <div className="space-y-3 max-h-[70vh] overflow-auto pr-1 scrollbar-thin">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.job_id || job.rank}
                    job={job}
                    onView={setSelectedJob}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="space-y-3">
            <EmailPreview />
            {emailStatus && (
              <div className="glass-panel rounded-2xl p-3 text-[11px] text-slate-200">
                {emailStatus}
              </div>
            )}
            <div className="glass-panel rounded-2xl p-3 text-[11px] text-slate-400">
              <div className="font-semibold text-slate-200 mb-1">
                24-hour filter is always on
              </div>
              <p>
                Every search calls JSearch with{' '}
                <code className="rounded bg-slate-900 px-1 py-0.5 text-[10px]">
                  date_posted: &quot;today&quot;
                </code>
                . Only jobs posted in the last 24 hours are included in the
                dashboard and digest.
              </p>
            </div>
          </div>
        </div>
      )}

      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
}

export default Dashboard;

