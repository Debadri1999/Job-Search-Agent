import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  'Step 1/4: Searching 16 job queries across LinkedIn, Indeed, Glassdoor...',
  'Step 2/4: Found jobs. Deduplicating and enforcing last-24h filter...',
  'Step 3/4: Scoring unique jobs with Claude (or keyword fallback)...',
  'Step 4/4: Ranking and selecting top 50 matches...'
];

function ProgressSteps({ activeStep, message }) {
  if (!activeStep) return null;

  return (
    <div className="glass-panel rounded-2xl px-4 py-3 space-y-2 text-[11px] text-slate-200">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
        >
          {message || steps[activeStep - 1]}
        </motion.div>
      </AnimatePresence>
      <div className="flex gap-1">
        {steps.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 flex-1 rounded-full ${
              idx < activeStep ? 'bg-electric' : 'bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default ProgressSteps;

