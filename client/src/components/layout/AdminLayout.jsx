import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Briefcase, 
  Settings, LogOut, ChevronRight, Menu, X,
  ShieldCheck, BarChart3, FileBarChart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const sidebarLINKS = [
  { name: 'Overview', path: '/admin', icon: <LayoutDashboard size={20} /> },
  { name: 'Students', path: '/admin/users', icon: <Users size={20} /> },
  { name: 'Career Data', path: '/admin/careers', icon: <BarChart3 size={20} /> },
  { name: 'Job Listings', path: '/admin/jobs', icon: <Briefcase size={20} /> },
  { name: 'Reports', path: '/admin/reports', icon: <FileBarChart size={20} /> },
];

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-900 flex">
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="fixed inset-y-0 left-0 z-50 bg-white dark:bg-dark-800 border-r border-slate-200 dark:border-slate-800 hidden lg:flex flex-col shadow-sm transition-all"
      >
        {/* Logo Area */}
        <div className="h-20 flex items-center px-6 border-b border-slate-50 dark:border-slate-800">
           <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900">
                <ShieldCheck size={24} />
              </div>
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-heading font-extrabold text-xl text-slate-900 dark:text-white whitespace-nowrap"
                  >
                    Admin <span className="text-primary-600">Sarthi</span>
                  </motion.span>
                )}
              </AnimatePresence>
           </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {sidebarLINKS.map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/admin'}
              className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all
                ${isActive 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' 
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-dark-700/50 hover:text-slate-900 dark:hover:text-white'}
              `}
            >
              <span className="shrink-0">{link.icon}</span>
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="whitespace-nowrap"
                  >
                    {link.name}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && isSidebarOpen && <ChevronRight size={14} className="ml-auto opacity-50" />}
            </NavLink>
          ))}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-slate-50 dark:border-slate-800">
           <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-400 hover:text-primary-500 transition-colors"
           >
              <Settings size={20} />
              {isSidebarOpen && <span className="font-bold">Settings</span>}
           </button>
           <Link to="/login" className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-400 hover:text-red-500 transition-colors">
              <LogOut size={20} />
              {isSidebarOpen && <span className="font-bold">Sign Out</span>}
           </Link>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-20 transition-all duration-300">
         <header className="sticky top-0 z-40 h-20 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Administrator Portal</h2>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Admin User</p>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Super Admin</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-dark-800 border-2 border-white dark:border-slate-700 shadow-sm" />
            </div>
         </header>

         <div className="p-8">
            <Outlet />
         </div>
      </main>

    </div>
  );
}
