import { motion } from 'framer-motion';
import { ClipboardList, Sparkles, Navigation } from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Take Smart Assessment",
    desc: "Answer a few situational questions about your strengths, background, and life goals.",
    icon: <ClipboardList size={28} />,
    color: "text-blue-500",
    bg: "bg-blue-100 dark:bg-blue-900/40"
  },
  {
    number: "02",
    title: "AI Analyzes Your Profile",
    desc: "Our engine maps your unique traits against thousands of job profiles instantly.",
    icon: <Sparkles size={28} />,
    color: "text-orange-500",
    bg: "bg-orange-100 dark:bg-orange-900/40"
  },
  {
    number: "03",
    title: "Receive Career Plan + Roadmap",
    desc: "Get your top 5 matched careers complete with month-by-month learning paths.",
    icon: <Navigation size={28} />,
    color: "text-emerald-500",
    bg: "bg-emerald-100 dark:bg-emerald-900/40"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Get Career Guidance in <span className="text-primary-600 dark:text-primary-400">3 Simple Steps</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Line Desktop */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-slate-200 dark:bg-slate-700 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 border-slate-50 dark:border-dark-900 shadow-xl mb-8 relative ${step.bg} ${step.color}`}>
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-xs ring-4 ring-slate-50 dark:ring-dark-900">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-sm">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
