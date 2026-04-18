import { useState } from 'react';
import { 
  Search, MoreVertical, Mail, 
  MapPin, Calendar, CheckCircle2, XCircle 
} from 'lucide-react';

const MOCK_USERS = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', city: 'Kanpur', status: 'Completed', date: '16 Apr 2026' },
  { id: 2, name: 'Ananya Gupta', email: 'ananya@example.com', city: 'Lucknow', status: 'Pending', date: '15 Apr 2026' },
  { id: 3, name: 'Vikram Singh', email: 'vikram@example.com', city: 'Varanasi', status: 'Completed', date: '15 Apr 2026' },
  { id: 4, name: 'Priya Verma', email: 'priya@example.com', city: 'Allahabad', status: 'In-Progress', date: '14 Apr 2026' },
  { id: 5, name: 'Siddharth Jain', email: 'sid@example.com', city: 'Jhansi', status: 'Completed', date: '14 Apr 2026' },
  { id: 6, name: 'Mehak Kaur', email: 'mehak@example.com', city: 'Agra', status: 'Pending', date: '13 Apr 2026' },
];

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = MOCK_USERS.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Student Directory</h1>
          <p className="text-sm text-slate-500">Manage {MOCK_USERS.length} registered students.</p>
        </div>
        
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text"
            className="w-full sm:w-64 h-11 pl-10 pr-4 bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all outline-none"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-dark-900/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Student</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Joined At</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-dark-700/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-600 font-bold text-xs">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                       <MapPin size={14} className="text-slate-400" />
                       {user.city}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider
                      ${user.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                        user.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}
                    `}>
                      {user.status === 'Completed' ? <CheckCircle2 size={10} /> : <div className="w-2.5 h-2.5 rounded-full bg-current opacity-50" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                       <Calendar size={14} />
                       {user.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                       <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-sm text-slate-400 font-medium italic">No students found matching your search.</p>
          </div>
        )}

        <div className="px-6 py-4 bg-slate-50/50 dark:bg-dark-900/30 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-slate-400">
           <span>Showing {filteredUsers.length} of {MOCK_USERS.length} results</span>
           <div className="flex gap-2">
              <button className="px-3 py-1 bg-white dark:bg-dark-800 border border-slate-200/50 dark:border-slate-700 rounded-md disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 bg-white dark:bg-dark-800 border border-slate-200/50 dark:border-slate-700 rounded-md disabled:opacity-50" disabled>Next</button>
           </div>
        </div>
      </div>

    </div>
  );
}
