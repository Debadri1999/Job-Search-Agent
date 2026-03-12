import { Link } from 'react-router-dom';
import { ArrowRight, FileUp, Sparkles, MousePointerClick } from 'lucide-react';
import Features from './Features.jsx';

function Hero() {
  return (
    <div className="space-y-10">
      <section className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-200">
            <Sparkles className="h-3 w-3" />
            <span>AI agent for early-career data roles</span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-slate-50">
            Your AI-powered job search agent for Analytics, Data & ML roles.
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            Upload your 3 tailored resumes and let Job Hunter AI search new
            roles posted in the last 24 hours, score them with Claude, and send
            a curated digest straight to your inbox every 12 hours.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/40 hover:bg-blue-500 transition"
            >
              🚀 Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-100 hover:bg-white/10 transition"
            >
              <FileUp className="h-4 w-4" />
              Upload resumes
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
            <span>Searches: LinkedIn • Indeed • Glassdoor • ZipRecruiter</span>
            <span>Powered by: JSearch API + Claude AI</span>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              12-hour digest preview
            </span>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] text-emerald-300 border border-emerald-400/30">
              Only jobs posted in last 24 hours
            </span>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-slate-900/80 to-navy-900/80 border border-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>🎯 Top matches</span>
              <span className="font-semibold text-emerald-400">12</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>💼 Strong matches</span>
              <span className="font-semibold text-amber-300">24</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>📋 Worth reviewing</span>
              <span className="font-semibold text-slate-200">14</span>
            </div>
            <div className="mt-2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="space-y-2 text-[11px] text-slate-300">
              <div className="flex items-center justify-between">
                <span>Data Engineer • Goldman Sachs</span>
                <span className="text-emerald-400 font-semibold">9.2</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Applied Data Scientist • Stripe</span>
                <span className="text-emerald-400 font-semibold">8.7</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/60 border border-white/5 px-4 py-3 text-[11px] text-slate-300">
            <div className="flex flex-col">
              <span className="font-medium">
                One click from search to apply
              </span>
              <span className="text-slate-400">
                Jobs come with direct apply links and visa-friendly insights.
              </span>
            </div>
            <MousePointerClick className="h-5 w-5 text-electric" />
          </div>
        </div>
      </section>

      <Features />
    </div>
  );
}

export default Hero;

