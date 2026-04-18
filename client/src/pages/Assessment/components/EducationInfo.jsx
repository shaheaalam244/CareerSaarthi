import { EDUCATION_LEVELS, STREAMS } from '../../../constants/assessment';
import Input from '../../../components/ui/Input';

export default function EducationInfo({ formData, updateData, errors }) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Education Background</h2>
        <p className="text-slate-500 dark:text-slate-400">Tell us about your academic qualifications and achievements.</p>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Current/Highest Qualification</label>
        <select 
          className="flex h-11 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          value={formData.educationLevel || ''}
          onChange={(e) => updateData({ educationLevel: e.target.value })}
        >
          <option value="">Select Level</option>
          {EDUCATION_LEVELS.map(level => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
        {errors?.educationLevel && <p className="text-xs text-red-500 ml-1">{errors.educationLevel}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Stream / Field of Study</label>
          <select 
            className="flex h-11 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
            value={formData.stream || ''}
            onChange={(e) => updateData({ stream: e.target.value })}
          >
            <option value="">Select Stream</option>
            {STREAMS.map(stream => (
              <option key={stream} value={stream}>{stream}</option>
            ))}
          </select>
        </div>
        <Input 
          label="Recent Percentage / CGPA" 
          placeholder="e.g. 78% or 8.5"
          value={formData.score || ''}
          onChange={(e) => updateData({ score: e.target.value })}
          error={errors?.score}
        />
      </div>

      <div className="p-4 bg-primary-50 dark:bg-primary-900/10 rounded-2xl border border-primary-100 dark:border-primary-800/50">
        <p className="text-sm text-primary-700 dark:text-primary-300 leading-relaxed">
          <strong>Tip:</strong> Your academic performance helps AI determine the difficulty level of initial career roadmaps.
        </p>
      </div>
    </div>
  );
}
