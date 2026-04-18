import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Rocket, Target, BookOpen } from 'lucide-react';

const roadmapSTEPS = [
  {
    duration: "Month 1-2",
    title: "The Foundations",
    icon: <BookOpen size={20} />,
    description: "Master the basic building blocks and core concepts required for this career track.",
    tasks: ["Core Theory & Syntax", "Setting up Dev Environment", "Basic Small Projects"]
  },
  {
    duration: "Month 3-5",
    title: "Advanced Specialization",
    icon: <Target size={20} />,
    description: "Move into complex frameworks, APIs, and real-world tools used by professionals.",
    tasks: ["Framework Mastery (React/Node)", "Portfolio Projects", "Version Control & Collaboration"]
  },
  {
    duration: "Month 6+",
    title: "Job Readiness & Portfolio",
    icon: <Rocket size={20} />,
    description: "Final polish, resume building, and applying for internships or junior roles.",
    tasks: ["System Design Basics", "Mock Interviews", "Resume & LinkedIn Optimization"]
  }
];

export default function RoadmapTimeline() {
  return (
    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-800 before:to-transparent">
      
      {roadmapSTEPS.map((step, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
        >
          {/* Dot */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-dark-800 bg-slate-100 dark:bg-dark-900 group-[.is-active]:bg-primary-600 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-500">
             {step.icon}
          </div>

          {/* Card */}
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-3xl bg-white dark:bg-dark-800 border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-primary-600 dark:text-primary-400 uppercase tracking-widest flex items-center gap-1.5">
                <Clock size={12} /> {step.duration}
              </span>
            </div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{step.description}</p>
            
            <ul className="space-y-2.5">
              {step.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
      
    </div>
  );
}
