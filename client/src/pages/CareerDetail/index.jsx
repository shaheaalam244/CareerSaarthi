import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, IndianRupee, TrendingUp, Globe, Briefcase, 
  Youtube, BookOpen, GraduationCap, ChevronRight 
} from 'lucide-react';
import { MOCK_RESULTS } from '../../data/mockCareers';
import PageWrapper from '../../components/common/PageWrapper';
import RoadmapTimeline from '../../components/career/RoadmapTimeline';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SALARY_TREND_DATA = [
  { year: 'Fresh', salary: 4 },
  { year: '1 Yr', salary: 6 },
  { year: '2 Yr', salary: 9 },
  { year: '3 Yr', salary: 14 },
  { year: '5 Yr', salary: 25 },
];

export default function CareerDetail() {
  const { slug } = useParams();
  const career = MOCK_RESULTS.find(c => c.slug === slug) || MOCK_RESULTS[0];

  return (
    <PageWrapper className="min-h-screen bg-white dark:bg-dark-900 pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/results" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Suggestions
        </Link>

        {/* Career Hero */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4 font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest text-sm">
              <span className="bg-primary-50 dark:bg-primary-900/40 px-3 py-1 rounded-lg border border-primary-100 dark:border-primary-800 tracking-normal">
                {career.match}% Match
              </span>
              <span>Available in India</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
              Become a <span className="text-primary-600">{career.title}</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold shadow-lg shadow-slate-900/10 active:scale-95 transition-all">
                Save Track
             </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          <div className="p-6 bg-slate-50 dark:bg-dark-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <IndianRupee className="text-primary-500 mb-3" size={24} />
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Entry Salary</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{career.salaryFresh}</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-dark-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <TrendingUp className="text-emerald-500 mb-3" size={24} />
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Growth Potential</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">High ROI</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-dark-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <Briefcase className="text-accent-500 mb-3" size={24} />
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Difficulty</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{career.difficulty}</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-dark-800 rounded-3xl border border-slate-100 dark:border-slate-700">
            <Globe className="text-purple-500 mb-3" size={24} />
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Remote-Work</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{career.remote ? 'Available' : 'Limited'}</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           
           {/* Roadmap (Left Column) */}
           <div className="lg:col-span-2 space-y-12">
             <div>
               <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-l-4 border-primary-600 pl-4">
                 Step-by-Step Learning Path
               </h2>
               <RoadmapTimeline />
             </div>
             
             {/* Salary Trend Chart */}
             <div className="bg-slate-50 dark:bg-dark-800 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Estimated Salary Growth (LPA)</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SALARY_TREND_DATA}>
                      <defs>
                        <linearGradient id="colorSal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                      <Area type="monotone" dataKey="salary" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-6 text-sm text-slate-500 text-center">Data based on current industry averages for Tier 1 & 2 cities in India.</p>
             </div>
           </div>

           {/* Resources (Right Column) */}
           <div className="lg:col-span-1 space-y-8">
             <div className="bg-white dark:bg-dark-800 border-2 border-primary-100 dark:border-slate-800 rounded-3xl p-8 sticky top-28">
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                 <GraduationCap className="text-primary-600" /> Free Resources
               </h3>
               
               <div className="space-y-4">
                 <div className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-dark-900 rounded-2xl hover:bg-primary-50 dark:hover:bg-primary-900/10 cursor-pointer transition-all">
                    <div className="flex items-center gap-3">
                      <Youtube className="text-red-500" size={20} />
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">YouTube Playlist</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                 </div>
                 <div className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-dark-900 rounded-2xl hover:bg-primary-50 dark:hover:bg-primary-900/10 cursor-pointer transition-all">
                    <div className="flex items-center gap-3">
                      <BookOpen className="text-primary-500" size={20} />
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Documentation</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                 </div>
                 <div className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-dark-900 rounded-2xl hover:bg-primary-50 dark:hover:bg-primary-900/10 cursor-pointer transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center bg-blue-600 rounded text-[10px] text-white font-bold">f</div>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">freeCodeCamp</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                 </div>
               </div>

               <div className="mt-10 p-6 bg-slate-900 rounded-2xl text-white">
                  <p className="text-xs font-bold uppercase text-primary-400 mb-2 tracking-widest">Next Action</p>
                  <p className="text-sm font-medium mb-4 leading-tight">Apply for entry-level internships in this field.</p>
                  <Link to="/jobs">
                    <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-xs uppercase tracking-wider">
                      Explore Internships
                    </button>
                  </Link>
               </div>
             </div>
           </div>

        </div>

      </div>
    </PageWrapper>
  );
}
