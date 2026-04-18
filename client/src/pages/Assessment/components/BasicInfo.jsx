import Input from '../../../components/ui/Input';

export default function BasicInfo({ formData, updateData, errors }) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Basic Information</h2>
        <p className="text-slate-500 dark:text-slate-400">Let's start with some foundational details about you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input 
          label="Legal Name" 
          placeholder="e.g. Rahul Sharma"
          value={formData.name || ''}
          onChange={(e) => updateData({ name: e.target.value })}
          error={errors?.name}
        />
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Age</label>
          <input 
            type="number"
            className="flex h-11 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 transition-all pointer-events-auto"
            placeholder="e.g. 21"
            value={formData.age || ''}
            onChange={(e) => updateData({ age: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Gender</label>
          <select 
            className="flex h-11 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
            value={formData.gender || ''}
            onChange={(e) => updateData({ gender: e.target.value })}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <Input 
          label="Current City" 
          placeholder="e.g. Kanpur"
          value={formData.city || ''}
          onChange={(e) => updateData({ city: e.target.value })}
          error={errors?.city}
        />
      </div>

      <Input 
        label="State" 
        placeholder="e.g. Uttar Pradesh"
        value={formData.state || ''}
        onChange={(e) => updateData({ state: e.target.value })}
      />
    </div>
  );
}
