import { motion } from 'framer-motion';
import { Target, TrendingUp, IndianRupee, Globe, Briefcase, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CareerMatchCard({ career, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-white dark:bg-dark-800 rounded-[2rem] p-6 lg:p-8 border border-slate-100 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-800 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 dark:bg-primary-900/10 rounded-full blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div className="flex flex-col lg:flex-row justify-between gap-6">
        {/* Header/Main Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
              <Target size={24} />
            </div>
            <div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors">
                {career.title}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{career.match}% Match Score</span>
                <span className="w-1 aspect-square bg-slate-300 rounded-full"></span>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">{career.demand} Demand</span>
              </div>
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
            {career.reason}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {career.skills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-dark-900 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg border border-slate-200/50 dark:border-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Column */}
        <div className="lg:w-64 lg:border-l border-slate-100 dark:border-slate-800 lg:pl-6 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400 flex items-center gap-2"><IndianRupee size={14} /> Starting Salary</span>
            <span className="font-bold text-slate-900 dark:text-white">{career.salaryFresh}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400 flex items-center gap-2"><TrendingUp size={14} /> 2-Yr Potential</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{career.salary2Yr}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400 flex items-center gap-2">
              {career.remote ? <Globe size={14} /> : <Briefcase size={14} />}
              Location
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-200">{career.remote ? 'Remote' : 'In-Office'}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Difficulty</span>
            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold
              ${career.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : 
                career.difficulty === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}
            `}>
              {career.difficulty}
            </span>
          </div>
          
          <Link to={`/career/${career.slug}`} className="block pt-2">
            <button className="w-full py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-primary-500/10 flex items-center justify-center gap-2 transition-all">
              View Full Roadmap <ChevronRight size={16} />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
