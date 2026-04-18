import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Monitor, Database, PenTool, Megaphone, Calculator, Building, GraduationCap, Briefcase, Globe, Cpu } from 'lucide-react';

const categories = [
  { name: 'Tech & Software', icon: Monitor, count: '120+ roles' },
  { name: 'Data & Analytics', icon: Database, count: '45+ roles' },
  { name: 'UI/UX Design', icon: PenTool, count: '30+ roles' },
  { name: 'Digital Marketing', icon: Megaphone, count: '55+ roles' },
  { name: 'Finance', icon: Calculator, count: '80+ roles' },
  { name: 'Government Jobs', icon: Building, count: '200+ exams' },
  { name: 'Teaching', icon: GraduationCap, count: '40+ paths' },
  { name: 'Sales & Business', icon: Briefcase, count: '90+ roles' },
  { name: 'Freelancing', icon: Globe, count: '60+ paths' },
  { name: 'AI Careers', icon: Cpu, count: '25+ emerging' },
];

export default function Categories() {
  return (
    <section className="py-24 bg-white dark:bg-dark-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Explore Career Paths
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              Browse hundreds of detailed career guides tailored for the Indian job market.
            </p>
          </div>
          <Link to="/careers" className="text-primary-600 dark:text-primary-400 font-medium hover:underline whitespace-nowrap">
            View all categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <Link to={`/careers?category=${category.name}`} className="group flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-dark-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent dark:from-primary-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="w-14 h-14 bg-white dark:bg-dark-800 shadow-sm rounded-full flex items-center justify-center mb-4 text-slate-600 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors z-10"
                  >
                    <Icon size={24} />
                  </motion.div>
                  
                  <h3 className="font-semibold text-slate-900 dark:text-white text-center text-sm md:text-base z-10">
                    {category.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-2 z-10">
                    {category.count}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
