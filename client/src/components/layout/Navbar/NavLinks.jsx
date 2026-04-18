import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const publicLinks = [
  { name: 'Home', path: '/' },
  { name: 'Careers', path: '/careers' },
  { name: 'Jobs', path: '/jobs' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'About', path: '/about' },
];

const protectedLinks = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Assessment', path: '/assessment' },
  { name: 'Recommendations', path: '/results' },
  { name: 'Jobs', path: '/jobs' },
];

export default function NavLinks({ isAuthenticated, isMobile = false, onClick }) {
  const location = useLocation();
  const links = isAuthenticated ? protectedLinks : publicLinks;

  return (
    <div className={isMobile ? "flex flex-col space-y-2 mt-4" : "hidden md:flex items-center space-x-1 lg:space-x-4"}>
      {links.map((link) => {
        const isActive = location.pathname === link.path;

        return (
          <Link
            key={link.path}
            to={link.path}
            onClick={onClick}
            className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500
              ${isMobile ? 'block w-full text-base py-3' : ''}
              ${isActive
                ? 'text-primary-600 dark:text-primary-400 font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-300'
              }
            `}
          >
            {link.name}
            
            {/* Desktop Active Underline Indicator */}
            {!isMobile && isActive && (
              <motion.div
                layoutId="navIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-500 mx-3 rounded-t-full"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            {/* Desktop Hover Indicator (pseudo element alternative) */}
            {!isMobile && !isActive && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary-300 dark:bg-primary-700/50 rounded-t-full transition-all duration-300 opacity-0 group-hover:w-3/4 group-hover:opacity-100" />
            )}
            
            {/* Mobile Active Indicator */}
            {isMobile && isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-primary-600 dark:bg-primary-500 rounded-r-md" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
