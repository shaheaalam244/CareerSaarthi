import { motion } from 'framer-motion';

export default function ChipSelection({ 
  title, 
  subtitle, 
  options, 
  selectedItems = [], 
  onToggle, 
  maxSelection = 5,
  error 
}) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = selectedItems.includes(option);
          
          return (
            <motion.button
              key={option}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onToggle(option)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border
                ${isSelected 
                  ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/30' 
                  : 'bg-white dark:bg-dark-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary-400 dark:hover:border-primary-700'
                }
              `}
            >
              {option}
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4">
        <p className="text-xs font-medium text-slate-400 italic">
          {selectedItems.length} selected (Min 1, Max {maxSelection})
        </p>
        {error && <p className="text-sm text-red-500 font-bold">{error}</p>}
      </div>
    </div>
  );
}
