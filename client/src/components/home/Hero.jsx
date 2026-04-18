import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Brain, Briefcase, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary-400/20 dark:bg-primary-600/10 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent-400/20 dark:bg-accent-600/10 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-start text-left"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium text-sm mb-6 border border-primary-100 dark:border-primary-800/50 shadow-sm"
            >
              <Sparkles size={16} />
              AI-Powered Career Guidance for India
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
              Find the Right <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">Career Path</span> With AI
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
              Get personalized career recommendations, roadmaps, salary insights, and job opportunities based on your interests, skills, and goals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/assessment">
                <motion.button 
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-semibold text-lg shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.23)] transition-all duration-300"
                >
                  Start Free Assessment <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/careers">
                <motion.button 
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-dark-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-full font-semibold text-lg shadow-sm hover:shadow-md transition-all duration-300"
                >
                  Explore Careers
                </motion.button>
              </Link>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-10 flex gap-6 text-sm font-medium text-slate-500 dark:text-slate-400"
            >
              <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>100% Free</div>
              <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>25k+ Students Guided</div>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Abstract visual mockup representing AI dashboard */}
            <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[90%] bg-gradient-to-b from-white/60 to-white/20 dark:from-dark-800/60 dark:to-dark-800/20 backdrop-blur-3xl border border-white/40 dark:border-slate-700/50 rounded-[40px] shadow-2xl overflow-hidden flex items-center justify-center">
              
              {/* Fake dashboard UI overlay */}
              <div className="absolute inset-4 rounded-[28px] border border-slate-100 dark:border-slate-800 bg-white dark:bg-dark-900 shadow-inner flex flex-col p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                </div>

                <div className="space-y-4">
                  <motion.div 
                    animate={{ y: [0, -5, 0] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center gap-4 border border-primary-100/50 dark:border-primary-800/30"
                  >
                    <div className="p-3 bg-white dark:bg-dark-800 rounded-xl shadow-sm text-primary-500"><Brain size={24} /></div>
                    <div>
                      <div className="h-4 w-32 bg-primary-200 dark:bg-primary-800 rounded mb-2"></div>
                      <div className="h-3 w-20 bg-primary-100 dark:bg-primary-900 rounded"></div>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 5, 0] }} 
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center gap-4 border border-emerald-100/50 dark:border-emerald-800/30"
                  >
                    <div className="p-3 bg-white dark:bg-dark-800 rounded-xl shadow-sm text-emerald-500"><TrendingUp size={24} /></div>
                    <div className="flex-1 w-full">
                      <div className="flex justify-between mb-2">
                        <div className="h-4 w-24 bg-emerald-200 dark:bg-emerald-800 rounded"></div>
                        <div className="h-4 w-12 bg-emerald-300 dark:bg-emerald-700 rounded"></div>
                      </div>
                      <div className="w-full h-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-emerald-400 dark:bg-emerald-500 rounded-full"></div>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [0, -4, 0] }} 
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="p-4 bg-accent-50 dark:bg-accent-900/20 rounded-2xl flex items-center gap-4 border border-accent-100/50 dark:border-accent-800/30"
                  >
                    <div className="p-3 bg-white dark:bg-dark-800 rounded-xl shadow-sm text-accent-500"><Briefcase size={24} /></div>
                    <div>
                      <div className="h-4 w-28 bg-accent-200 dark:bg-accent-800 rounded mb-2"></div>
                      <div className="h-3 w-40 bg-accent-100 dark:bg-accent-900 rounded"></div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
