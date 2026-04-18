import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, MoveLeft } from 'lucide-react';
import PageWrapper from '../../components/common/PageWrapper';

export default function NotFound() {
  return (
    <PageWrapper className="min-h-screen bg-white dark:bg-dark-900 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-12"
      >
        <h1 className="text-[12rem] font-heading font-black text-slate-100 dark:text-slate-800 leading-none select-none">
          404
        </h1>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
           <div className="w-24 h-24 rounded-3xl bg-primary-600 rotate-12 flex items-center justify-center text-white shadow-2xl shadow-primary-500/30">
              <span className="text-4xl font-bold font-heading">?</span>
           </div>
        </div>
      </motion.div>

      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">You've reached a dead end!</h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-md mb-10 text-lg leading-relaxed">
        The page you are looking for might have been moved, removed, or just never existed. Let's get you back on track.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/">
          <button className="px-10 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-bold shadow-xl shadow-primary-500/20 active:scale-95 transition-all flex items-center gap-2">
            <Home size={20} /> Take Me Home
          </button>
        </Link>
        <button 
          onClick={() => window.history.back()}
          className="px-10 py-4 bg-white dark:bg-dark-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-full font-bold shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center gap-2"
        >
          <MoveLeft size={20} /> Go Back
        </button>
      </div>

    </PageWrapper>
  );
}
