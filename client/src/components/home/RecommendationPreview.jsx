import { motion } from 'framer-motion';
import { Target, CheckCircle2, Zap } from 'lucide-react';

const mockResults = [
  { title: "Frontend Developer", match: 94, color: "text-primary-600", bg: "bg-primary-50 dark:bg-primary-900/20" },
  { title: "WordPress Developer", match: 89, color: "text-accent-600", bg: "bg-accent-50 dark:bg-accent-900/20" },
  { title: "Digital Marketer", match: 81, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" }
];

export default function RecommendationPreview() {
  return (
    <section className="py-24 bg-white dark:bg-dark-800 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Mock Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">
              See AI Magic In Action
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg">
              Our engine understands your context. Not just what you know, but where you want to go.
            </p>

            <div className="space-y-4">
              <div className="glass-card p-6 border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-dark-900/50">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Sample Student Profile</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="text-slate-700 dark:text-slate-200">Interested in coding & design</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="text-slate-700 dark:text-slate-200">Low budget for private colleges</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="text-slate-700 dark:text-slate-200">Wants to get a job in 6-12 months</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Mock Results */}
          <div className="relative">
             <div className="absolute inset-0 bg-primary-600/5 dark:bg-primary-500/5 rounded-[3rem] blur-3xl -z-10"></div>
             
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="glass-card p-8 border-slate-200 dark:border-slate-700 shadow-2xl relative"
             >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Zap className="text-accent-500 fill-accent-500" size={20} />
                    <span className="font-bold text-slate-900 dark:text-white">AI Career Matches</span>
                  </div>
                  <span className="text-xs font-medium text-slate-400">Generated in 0.8s</span>
                </div>

                <div className="space-y-4">
                  {mockResults.map((res, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                      className={`flex items-center justify-between p-4 rounded-xl border border-white/40 dark:border-slate-700 ${res.bg}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-dark-800 shadow-sm ${res.color}`}>
                          <Target size={20} />
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-white">{res.title}</span>
                      </div>
                      <span className={`font-bold ${res.color}`}>{res.match}%</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 flex justify-center">
                  <button className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
                    Try Your Assessment &rarr;
                  </button>
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
