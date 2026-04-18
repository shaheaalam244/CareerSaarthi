import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Briefcase, IndianRupee, 
  Filter, ChevronRight, Bookmark, Sparkles 
} from 'lucide-react';
import PageWrapper from '../../components/common/PageWrapper';
import Input from '../../components/ui/Input';

const MOCK_JOBS = [
  { id: 1, title: 'Junior Frontend Developer', company: 'TechNova', location: 'Lucknow', salary: '₹4.5 - 6 LPA', type: 'Full-time', tags: ['React', 'Remote'] },
  { id: 2, title: 'Digital Marketing Intern', company: 'GrowthStream', location: 'Kanpur', salary: '₹15,000/mo', type: 'Internship', tags: ['SEO', 'Content'] },
  { id: 3, title: 'UI/UX Designer', company: 'PixelFlow', location: 'Noida', salary: '₹6 - 10 LPA', type: 'Full-time', tags: ['Figma', 'Hybrid'] },
  { id: 4, title: 'Data Entry Associate', company: 'Reliant Corp', location: 'Allahabad', salary: '₹3 LPA', type: 'Full-time', tags: ['Excel', 'In-Office'] },
  { id: 5, title: 'HR Trainee', company: 'PeopleFirst', location: 'Varanasi', salary: '₹2.5 LPA', type: 'Internship', tags: ['Management'] },
  { id: 6, title: 'React Support Engineer', company: 'CloudBase', location: 'Remote', salary: '₹5 LPA', type: 'Contract', tags: ['Support', 'Remote'] },
];

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const filteredJobs = MOCK_JOBS.filter(job => 
    (job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     job.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedType === 'All' || job.type === selectedType)
  );

  return (
    <PageWrapper className="min-h-screen bg-slate-50 dark:bg-dark-900 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
           <div className="space-y-4 w-full md:w-1/2">
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                Find Fresh <span className="text-primary-600">Opportunities</span>
              </h1>
              <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                 <input 
                    type="text"
                    placeholder="Search by role or city (e.g. Lucknow)..."
                    className="w-full h-14 pl-12 pr-6 bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
           </div>
           
           <div className="hidden md:flex flex-wrap gap-2 mb-2">
              {['All', 'Full-time', 'Internship', 'Contract'].map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border
                    ${selectedType === type 
                      ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/20' 
                      : 'bg-white dark:bg-dark-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-primary-400'
                    }
                  `}
                >
                  {type}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-8">
             <div className="bg-white dark:bg-dark-800 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-700 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Filter Jobs</h3>
                   <Filter size={16} className="text-slate-400" />
                </div>
                
                <div className="space-y-6">
                   <div>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-4">Location</p>
                      <div className="space-y-3">
                         {['Remote', 'Lucknow', 'Kanpur', 'Noida'].map(loc => (
                           <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                             <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600" />
                             <span className="text-sm font-medium text-slate-500 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{loc}</span>
                           </label>
                         ))}
                      </div>
                   </div>
                   
                   <div>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-4">Salary Range</p>
                      <input type="range" className="w-full accent-primary-600 mb-2" />
                      <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                         <span>₹0</span>
                         <span>₹15L+</span>
                      </div>
                   </div>
                </div>
             </div>

             <div className="bg-gradient-to-br from-indigo-600 to-primary-700 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden">
                <Sparkles className="absolute -top-4 -right-4 w-24 h-24 opacity-20" />
                <h4 className="text-xl font-bold mb-3">AI Matching</h4>
                <p className="text-primary-100 text-xs mb-6 leading-relaxed">
                   Based on your recent assessment, you are a 94% match for Frontend roles.
                </p>
                <button className="w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">
                   View Matched Only
                </button>
             </div>
          </div>

          {/* Jobs List (Main Area) */}
          <div className="lg:col-span-3 space-y-4">
             <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-slate-500 font-medium">Showing {filteredJobs.length} active openings</p>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                   Sort by: <span className="text-primary-600 cursor-pointer">Relevance</span>
                </div>
             </div>

             <AnimatePresence mode="popLayout">
               {filteredJobs.map((job, idx) => (
                 <motion.div
                   key={job.id}
                   layout
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   transition={{ delay: idx * 0.05 }}
                   className="group relative bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-800 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                 >
                   <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded uppercase">{job.type}</span>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{job.location}</p>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors mb-1">{job.title}</h3>
                      <p className="text-sm font-bold text-slate-500 mb-4">{job.company}</p>
                      
                      <div className="flex flex-wrap gap-2">
                         {job.tags.map(tag => (
                           <span key={tag} className="px-2 py-0.5 bg-slate-100 dark:bg-dark-900 text-slate-400 text-[10px] font-bold rounded border border-slate-200/50 dark:border-slate-700 uppercase">{tag}</span>
                         ))}
                      </div>
                   </div>

                   <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 border-t sm:border-t-0 sm:border-l border-slate-50 dark:border-slate-800 pt-4 sm:pt-0 sm:pl-8">
                      <div className="text-right">
                         <p className="text-sm font-bold text-slate-900 dark:text-white">{job.salary}</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Per Annum</p>
                      </div>
                      <div className="flex gap-2">
                         <button className="p-2 bg-slate-50 dark:bg-dark-900 text-slate-400 hover:text-primary-600 rounded-xl transition-colors">
                            <Bookmark size={20} />
                         </button>
                         <button className="px-6 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary-500/10 transition-all flex items-center gap-2 group-hover:gap-3">
                            Apply <ChevronRight size={14} />
                         </button>
                      </div>
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>

             {filteredJobs.length === 0 && (
               <div className="py-20 text-center">
                  <p className="text-slate-400 font-bold italic">No jobs match your current search / filters.</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
