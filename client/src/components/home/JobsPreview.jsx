import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, IndianRupee } from 'lucide-react';

const mockJobs = [
  { 
    title: "Frontend Intern", 
    company: "TechNova Solutions", 
    location: "Lucknow, IN", 
    salary: "₹15,000/mo", 
    type: "Remote Available" 
  },
  { 
    title: "HR Executive", 
    company: "Spark Talent", 
    location: "Kanpur, IN", 
    salary: "₹3.5 - 4.2 LPA", 
    type: "Full Time" 
  },
  { 
    title: "Junior Digital Marketer", 
    company: "Growth Boost", 
    location: "Noida, IN", 
    salary: "₹25,000/mo", 
    type: "In Office" 
  },
  { 
    title: "Support Engineer", 
    company: "CloudCore", 
    location: "Remote", 
    salary: "₹4.5 LPA", 
    type: "Contract" 
  }
];

export default function JobsPreview() {
  return (
    <section className="py-24 bg-white dark:bg-dark-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Fresh Jobs For Students
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Current openings matched for entry-level talent in Tier 2 & 3 cities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mockJobs.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                <Briefcase size={20} />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">{job.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-500 mb-4">{job.company}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin size={14} className="text-slate-400" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <IndianRupee size={14} className="text-slate-400" />
                  {job.salary}
                </div>
              </div>

              <Link to="/jobs">
                <button className="w-full py-2 text-xs font-bold text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900/50 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                  Details
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/jobs">
            <button className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Explore All Jobs
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
