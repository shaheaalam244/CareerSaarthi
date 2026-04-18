import { WORK_PREFERENCES } from '../../../constants/assessment';

export default function PreferencesInfo({ formData, updateData, errors }) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Work Preferences</h2>
        <p className="text-slate-500 dark:text-slate-400">Where and how would you like to work in your ideal career?</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {WORK_PREFERENCES.map((pref) => (
          <button
            key={pref.value}
            onClick={() => updateData({ workPreference: pref.value })}
            className={`flex items-start text-left p-6 rounded-2xl border-2 transition-all duration-300
              ${formData.workPreference === pref.value 
                ? 'bg-primary-50 dark:bg-primary-900/10 border-primary-500 shadow-md ring-1 ring-primary-500' 
                : 'bg-white dark:bg-dark-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
              }
            `}
          >
            <div className={`mt-1 h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 mr-4
              ${formData.workPreference === pref.value ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-300'}
            `}>
              {formData.workPreference === pref.value && (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{pref.label}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{pref.description}</p>
            </div>
          </button>
        ))}
      </div>
      
      {errors?.workPreference && (
        <p className="text-sm text-red-500 font-bold text-center">{errors.workPreference}</p>
      )}
    </div>
  );
}
