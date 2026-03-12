import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

function SearchButton({ onClick, loading }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={loading}
      className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/40 ${
        loading
          ? 'bg-slate-700 cursor-wait'
          : 'bg-electric hover:bg-blue-500 cursor-pointer'
      }`}
    >
      <span className="absolute -inset-px rounded-full bg-gradient-to-r from-blue-500/40 via-sky-400/40 to-indigo-500/40 blur-lg opacity-60 animate-pulse pointer-events-none" />
      <span className="relative inline-flex items-center gap-2">
        <Sparkles className="h-4 w-4" />
        {loading ? 'Finding your jobs...' : 'Get My Jobs'}
      </span>
    </motion.button>
  );
}

export default SearchButton;

