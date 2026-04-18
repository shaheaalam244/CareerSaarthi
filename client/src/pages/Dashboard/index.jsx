import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  History, Bookmark, Settings, ArrowRight, Star, 
  Target, GraduationCap, Briefcase 
} from 'lucide-react';
import PageWrapper from '../../components/common/PageWrapper';
import { useAuthStore } from '../../store/useAuthStore';

export default function Dashboard() {
  const { user } = useAuthStore();

  return (
    <PageWrapper className="min-h-screen bg-slate-50 dark:bg-dark-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
              Hi, <span className="text-primary-600">{user?.name || 'Student'}</span>! 👋
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Here's your career progress at a glance.</p>
          </div>
          <Link to="/assessment">
            <button className="px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-bold shadow-xl shadow-primary-500/20 active:scale-95 transition-all">
              Retake Assessment
            </button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-dark-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
              <History size={24} />
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">1</h3>
            <p className="text-sm font-medium text-slate-400">Assessment Completed</p>
          </div>
          <div className="bg-white dark:bg-dark-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
              <Bookmark size={24} />
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">0</h3>
            <p className="text-sm font-medium text-slate-400">Saved Career Paths</p>
          </div>
          <div className="bg-white dark:bg-dark-800 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
              <Star size={24} />
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">Low</h3>
            <p className="text-sm font-medium text-slate-400">Resume Score</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Dashboard Feed (Left) */}
          <div className="lg:col-span-2 space-y-8">
             {/* Latest Assessment result summary */}
             <div className="bg-white dark:bg-dark-800 rounded-[2.5rem] p-8 border-2 border-primary-50 dark:border-slate-700 overflow-hidden relative">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-3xl"></div>
               <div className="flex justify-between items-start mb-8">
                 <div>
                   <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Match Result</h2>
                   <p className="text-sm text-slate-500">Analysis from April 16, 2026</p>
                 </div>
                 <Link to="/results">
                   <button className="text-sm font-bold text-primary-600 hover:underline flex items-center gap-1">
                     Full Results <ArrowRight size={14} />
                   </button>
                 </Link>
               </div>

               <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100 dark:text-slate-700" />
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364} strokeDashoffset={364 - (364 * 94) / 100} className="text-primary-600" />
                    </svg>
                    <span className="absolute text-2xl font-extrabold text-slate-900 dark:text-white">94%</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">Frontend Developer</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                      You showed excellent aptitude for visual design and logical structures. 
                      You have 3 out of 5 core skills ready for entry-level hiring.
                    </p>
                    <Link to="/career/frontend-developer">
                      <button className="px-6 py-2.5 bg-slate-900 dark:bg-slate-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider">
                        Continue Roadmap
                      </button>
                    </Link>
                  </div>
               </div>
             </div>

             {/* Action Items */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl border border-emerald-100 dark:border-emerald-800/30 flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-dark-800 rounded-2xl shadow-sm text-emerald-600"><GraduationCap size={20} /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Skill up today</p>
                    <p className="text-xs text-slate-500 leading-normal">Learn JavaScript Basics (ES6) on YouTube. 12 mins daily.</p>
                  </div>
                </div>
                <div className="p-6 bg-accent-50 dark:bg-accent-900/10 rounded-3xl border border-accent-100 dark:border-accent-800/30 flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-dark-800 rounded-2xl shadow-sm text-accent-600"><Briefcase size={20} /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Apply for Jobs</p>
                    <p className="text-xs text-slate-500 leading-normal">4 Internships found in Lucknow matching your profile.</p>
                  </div>
                </div>
             </div>
          </div>

          {/* Sidebar Area (Right) */}
          <div className="space-y-8">
             <div className="bg-white dark:bg-dark-800 border border-slate-100 dark:border-slate-700 rounded-[2rem] p-8 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Quick Filters</h3>
                <div className="space-y-4">
                  <p className="text-sm font-medium text-slate-400">Show only:</p>
                  <label className="flex items-center gap-3 cursor-pointer p-3 hover:bg-slate-50 dark:hover:bg-dark-700 rounded-xl transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Remote Only</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer p-3 hover:bg-slate-50 dark:hover:bg-dark-700 rounded-xl transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Fresher Hiring</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer p-3 hover:bg-slate-50 dark:hover:bg-dark-700 rounded-xl transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded text-primary-600" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Tier 2 Ready</span>
                  </label>
                </div>
             </div>

             <div className="bg-gradient-to-br from-indigo-600 to-primary-800 rounded-[2rem] p-8 text-white">
                <Target size={32} className="mb-4 opacity-50" />
                <h3 className="text-xl font-bold mb-4">Master Your Skills</h3>
                <p className="text-primary-100 text-sm mb-6 leading-relaxed">
                  Completing your profile increases the accuracy of our career engine by 40%.
                </p>
                <Link to="/profile">
                  <button className="w-full py-3 bg-white text-primary-900 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/10">
                    Complete Profile
                  </button>
                </Link>
             </div>
          </div>

        </div>

      </div>
    </PageWrapper>
  );
}
