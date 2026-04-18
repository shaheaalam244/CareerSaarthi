import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';

const roadmapData = {
  frontend: {
    title: "Frontend Developer",
    stages: [
      { 
        time: "6 Months", 
        title: "Foundation & First Projects", 
        items: ["HTML5 & Semantics", "CSS3 (Flexbox/Grid)", "Modern JavaScript (ES6+)", "Personal Portfolio Project"] 
      },
      { 
        time: "1 Year", 
        title: "Advanced Frameworks", 
        items: ["React.js Core", "State Management (Zustand)", "API Integration", "Internship Projects"] 
      },
      { 
        time: "2 Years", 
        title: "Professional Growth", 
        items: ["Next.js & Performance", "Testing (Jest/Cyper)", "System Design", "High Growth Salary Role"] 
      }
    ]
  },
  backend: {
    title: "Backend Developer",
    stages: [
      { 
        time: "6 Months", 
        title: "Server Basics", 
        items: ["Node.js Basics", "Express.js", "MongoDB / SQL", "CRUD Applications"] 
      },
      { 
        time: "1 Year", 
        title: "Architecture & Security", 
        items: ["Auth Systems (JWT)", "Database Optimization", "Microservices", "Scalable Projects"] 
      },
      { 
        time: "2 Years", 
        title: "Enterprise Solutions", 
        items: ["Docker & K8s", "Cloud (AWS/GCP)", "DevOps Basics", "Senior Engineer Path"] 
      }
    ]
  }
};

export default function RoadmapPreview() {
  const [activeTab, setActiveTab] = useState('frontend');

  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Not Just Careers — <span className="text-primary-600 dark:text-primary-400">Full Roadmaps</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Get exclusive learning paths for each stage of your career journey.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex justify-center p-1 bg-slate-200 dark:bg-dark-800 rounded-2xl mb-12 w-fit mx-auto">
            {Object.keys(roadmapData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-white dark:bg-dark-700 text-primary-600 dark:text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {roadmapData[tab].title}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {roadmapData[activeTab].stages.map((stage, i) => (
                  <div 
                    key={i} 
                    className="glass-card p-6 border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-900 transition-colors"
                  >
                    <div className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold mb-4">
                      <Calendar size={16} />
                      <span className="text-sm">{stage.time}</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                      {stage.title}
                    </h4>
                    <ul className="space-y-3">
                      {stage.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
