export default function ConstraintsInfo({ formData, updateData, errors }) {
  const options = [
    { key: 'needJobUrgent', label: 'Need a job urgently (within 6 months)?' },
    { key: 'lowBudget', label: 'Have a limited budget for further studies?' },
    { key: 'hasLaptop', label: 'Do you own a laptop / computer?' },
    { key: 'canRelocate', label: 'Are you open to relocating to another city?' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Practical Constraints</h2>
        <p className="text-slate-500 dark:text-slate-400">Be honest here - this helps AI suggest realistic paths you can actually achieve.</p>
      </div>

      <div className="space-y-4">
        {options.map((opt) => (
          <label 
            key={opt.key}
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer
              ${formData[opt.key] 
                ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-500 shadow-sm' 
                : 'bg-white dark:bg-dark-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }
            `}
          >
            <span className="font-semibold text-slate-700 dark:text-slate-200">{opt.label}</span>
            <div className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 bg-slate-200 dark:bg-slate-700">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={formData[opt.key] || false}
                onChange={(e) => updateData({ [opt.key]: e.target.checked })}
              />
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData[opt.key] ? 'translate-x-6' : 'translate-x-1'}`} />
            </div>
          </label>
        ))}
      </div>

      <div className="space-y-2 pt-4">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Daily Study/Learning Hours</label>
        <div className="flex items-center gap-4">
          <input 
            type="range" 
            min="1" 
            max="12" 
            step="1"
            className="flex-1 accent-primary-600"
            value={formData.studyHours || 4}
            onChange={(e) => updateData({ studyHours: parseInt(e.target.value) })}
          />
          <span className="w-16 text-center font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-lg">
            {formData.studyHours || 4} hrs
          </span>
        </div>
      </div>
    </div>
  );
}
