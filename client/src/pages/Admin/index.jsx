import { motion } from 'framer-motion';
import { 
  Users, Target, FileCheck, IndianRupee, 
  TrendingUp, TrendingDown 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';

const ADMIN_STATS_DATA = [
  { name: 'Mon', users: 120, tests: 80 },
  { name: 'Tue', users: 190, tests: 110 },
  { name: 'Wed', users: 150, tests: 95 },
  { name: 'Thu', users: 210, tests: 140 },
  { name: 'Fri', users: 250, tests: 180 },
  { name: 'Sat', users: 310, tests: 220 },
  { name: 'Sun', users: 280, tests: 190 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value="12,482" 
          change="+14%" 
          isPositive={true} 
          icon={<Users className="text-blue-600" size={20} />} 
        />
        <StatCard 
          title="Assessments Taken" 
          value="8,924" 
          change="+8%" 
          isPositive={true} 
          icon={<FileCheck className="text-emerald-600" size={20} />} 
        />
        <StatCard 
          title="Top Career Match" 
          value="Software" 
          change="32%" 
          isPositive={true} 
          icon={<Target className="text-purple-600" size={20} />} 
        />
        <StatCard 
          title="Revenue (Mock)" 
          value="₹0.00" 
          change="0%" 
          isPositive={false} 
          icon={<IndianRupee className="text-amber-600" size={20} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Registration Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
           <div className="flex justify-between items-center mb-8">
              <div>
                 <h3 className="font-bold text-slate-900 dark:text-white">Activity Overview</h3>
                 <p className="text-xs text-slate-400">Weekly registrations vs assessment completions</p>
              </div>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-primary-600"></span> Registrations
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Assessments
                 </div>
              </div>
           </div>

           <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ADMIN_STATS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                  />
                  <Bar dataKey="users" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={32} />
                  <Bar dataKey="tests" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Recent Notifications / Alerts */}
        <div className="lg:col-span-1 bg-white dark:bg-dark-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
           <h3 className="font-bold text-slate-900 dark:text-white mb-6">System Health</h3>
           <div className="space-y-6">
              <div className="flex gap-4">
                 <div className="w-1.5 h-auto bg-emerald-500 rounded-full"></div>
                 <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">API Gateway Online</p>
                    <p className="text-xs text-slate-500">Latency: 42ms</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="w-1.5 h-auto bg-amber-500 rounded-full"></div>
                 <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">High Traffic Alert</p>
                    <p className="text-xs text-slate-500">Processing queue +23%</p>
                 </div>
              </div>
              <div className="pt-6 border-t border-slate-50 dark:border-slate-800">
                 <button className="w-full py-3 bg-slate-50 dark:bg-dark-900 text-slate-400 hover:text-primary-600 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors">
                    View Logs
                 </button>
              </div>
           </div>
        </div>

      </div>

    </div>
  );
}

function StatCard({ title, value, change, isPositive, icon }) {
   return (
      <div className="bg-white dark:bg-dark-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
         <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-slate-50 dark:bg-dark-900 rounded-xl border border-slate-100 dark:border-slate-700">
               {icon}
            </div>
            <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-emerald-600' : 'text-slate-400'}`}>
               {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
               {change}
            </div>
         </div>
         <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</h4>
         <p className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">{value}</p>
      </div>
   );
}
