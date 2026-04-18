import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Logo from './Logo';
import NavLinks from './NavLinks';
import CTAButton from './CTAButton';
import { useUiStore } from '../../../store/useUiStore';
import { useAuthStore } from '../../../store/useAuthStore';

export default function MobileDrawer() {
  const { isDrawerOpen, closeDrawer } = useUiStore();
  const { isAuthenticated, logout } = useAuthStore();
  
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isDrawerOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white dark:bg-dark-900 shadow-2xl flex flex-col md:hidden border-l border-slate-200 dark:border-slate-800"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-800">
              <Logo onClick={closeDrawer} />
              <button 
                onClick={closeDrawer}
                className="p-2 -mr-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <NavLinks isAuthenticated={isAuthenticated} isMobile={true} onClick={closeDrawer} />
            </div>
            
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              {isAuthenticated ? (
                <button 
                  onClick={() => { logout(); closeDrawer(); }}
                  className="w-full py-3 px-4 text-center text-red-600 dark:text-red-400 font-medium hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors border border-red-200 dark:border-red-900/30"
                >
                  Log out
                </button>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={closeDrawer}
                    className="block w-full py-3 px-4 text-center text-primary-600 dark:text-primary-400 font-semibold hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors border border-primary-200 dark:border-primary-800"
                  >
                    Log in
                  </Link>
                  <CTAButton isMobile={true} onClick={closeDrawer} />
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
