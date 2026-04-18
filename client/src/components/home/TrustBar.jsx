export default function TrustBar() {
  return (
    <div className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-6">
          Trusted by students across India
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-70">
          <div className="flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">25,000+</span>
            <span className="text-sm text-slate-500 font-medium">Assessments</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">300+</span>
            <span className="text-sm text-slate-500 font-medium">Career Paths</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-xl font-bold text-slate-800 dark:text-slate-200">Tier 2/3 Cities</span>
            <span className="text-sm text-slate-500 font-medium">Core Focus</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">4.9/5</span>
            <span className="text-sm text-slate-500 font-medium">Satisfaction</span>
          </div>
        </div>
      </div>
    </div>
  );
}
