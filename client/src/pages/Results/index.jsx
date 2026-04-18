import { motion } from 'framer-motion';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer 
} from 'recharts';
import { MOCK_RESULTS, SKILL_CHART_DATA } from '../../data/mockCareers';
import CareerMatchCard from './components/CareerMatchCard';
import PageWrapper from '../../components/common/PageWrapper';
import { Sparkles, Trophy, Download } from 'lucide-react';

export default function Results() {
  return (
    <PageWrapper className="min-h-screen bg-slate-50 dark:bg-dark-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold mb-4 uppercase tracking-wider"
            >
              <Trophy size={14} /> Assessment Complete
            </motion.div>
            <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-2">
              Your Career <span className="text-primary-600">Blueprints</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl">
              Based on your skills and constraints, we've identified 5 paths with the highest ROI and stability for you.
            </p>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
            <Download size={18} /> Download Full Report
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Skill Analysis Chart */}
          <div className="lg:col-span-1 bg-white dark:bg-dark-800 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col items-center">
            <div className="text-center mb-8">
              <h3 className="font-bold text-slate-900 dark:text-white">Skill Signature</h3>
              <p className="text-xs text-slate-400 mt-1">Your potential vs Market demands</p>
            </div>
            
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILL_CHART_DATA}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Radar
                    name="Your Strengths"
                    dataKey="A"
                    stroke="#2563eb"
                    fill="#3b82f6"
                    fillOpacity={0.5}
                  />
                  <Radar
                    name="Market Demand"
                    dataKey="B"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-8 space-y-3 w-full">
              <div className="flex items-center justify-between p-3 bg-primary-50 dark:bg-primary-900/10 rounded-xl">
                <span className="text-xs font-bold text-primary-700 dark:text-primary-300">Top Skill</span>
                <span className="text-xs font-extrabold text-primary-900 dark:text-white">English Speaking</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Growth Area</span>
                <span className="text-xs font-extrabold text-emerald-900 dark:text-white">Applied Math</span>
              </div>
            </div>
          </div>

          {/* Quick Insights */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden">
                <Sparkles className="absolute -top-4 -right-4 w-24 h-24 opacity-20" />
                <h3 className="text-3xl font-extrabold mb-2">94%</h3>
                <p className="text-primary-100 font-medium leading-tight">Career Match with <br />Frontend Development</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold bg-white/10 w-fit px-3 py-1 rounded-full border border-white/20">
                  Top Priority Track
                </div>
              </div>
              <div className="bg-white dark:bg-dark-800 border border-slate-100 dark:border-slate-700 rounded-[2rem] p-8 shadow-sm">
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">₹12L</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium leading-tight">Max Potential Salary <br />within 24 Months</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 w-fit px-3 py-1 rounded-full">
                  High ROI Detected
                </div>
              </div>
            </div>

            <div className="bg-slate-900 dark:bg-dark-800 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center gap-8 border border-white/5 shadow-2xl">
              <div className="flex-1">
                <h4 className="text-xl font-bold mb-2">Ready to start?</h4>
                <p className="text-slate-400 text-sm">We've selected the best free resources across the web to help you start your journey today without spending a single Rupee.</p>
              </div>
              <button className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold shadow-lg shadow-accent-500/20 whitespace-nowrap transition-all active:scale-95">
                Explore Learning Hub
              </button>
            </div>
          </div>
        </div>

        {/* Top 5 Recommendations List */}
        <div className="space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recommended Paths</h2>
            <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-800"></div>
          </div>
          
          <div className="space-y-6">
            {MOCK_RESULTS.map((career, idx) => (
              <CareerMatchCard key={career.id} career={career} index={idx} />
            ))}
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
