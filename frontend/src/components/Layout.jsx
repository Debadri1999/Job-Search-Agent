import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Mail, Settings, Gauge } from 'lucide-react';

function Layout({ children }) {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? 'text-white' : 'text-slate-400';

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 text-slate-100">
      <header className="border-b border-white/10 bg-navy-900/70 backdrop-blur-xl sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-electric to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-semibold tracking-wide text-slate-50">
                Job Hunter AI
              </span>
              <span className="text-[11px] text-slate-400">
                Data & ML job search agent
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/" className={isActive('/')}>
              Overview
            </Link>
            <Link to="/dashboard" className={isActive('/dashboard')}>
              Dashboard
            </Link>
            <Link to="/settings" className={isActive('/settings')}>
              Settings
            </Link>
            <div className="flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-200">
              <Gauge className="h-3 w-3" />
              <span>Last 24 hours only</span>
            </div>
          </nav>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-electric px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/40 hover:bg-blue-500 transition"
          >
            <Mail className="h-4 w-4" />
            Get My Jobs
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        {children}
      </main>

      <footer className="mt-8 border-t border-white/5 py-6 text-center text-xs text-slate-500">
        Built as a portfolio project • Optimized for Analytics & Data roles
      </footer>

      <nav className="md:hidden fixed bottom-3 inset-x-4 glass-panel rounded-2xl px-4 py-2 flex items-center justify-between">
        <Link to="/dashboard" className="flex flex-col items-center gap-1">
          <Briefcase className="h-5 w-5" />
          <span className="text-[11px]">Jobs</span>
        </Link>
        <Link to="/settings" className="flex flex-col items-center gap-1">
          <Settings className="h-5 w-5" />
          <span className="text-[11px]">Settings</span>
        </Link>
      </nav>
    </div>
  );
}

export default Layout;

