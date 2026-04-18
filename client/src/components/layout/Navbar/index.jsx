import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import { useUiStore } from '../../../store/useUiStore';
import { useAuthStore } from '../../../store/useAuthStore';

// Subcomponents
import Logo from './Logo';
import NavLinks from './NavLinks';
import CTAButton from './CTAButton';
import UserMenu from './UserMenu';
import NotificationBell from './NotificationBell';
import MobileDrawer from './MobileDrawer';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleDarkMode, openDrawer } = useUiStore();
  const { isAuthenticated } = useAuthStore();

  // Scroll effect for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ease-in-out
          ${scrolled 
            ? 'bg-white/80 dark:bg-dark-900/80 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800 h-16' 
            : 'bg-transparent border-transparent h-20'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            
            {/* Left: Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Logo />
            </div>

            {/* Center: Navigation Links (Desktop) */}
            <div className="hidden md:flex flex-1 justify-center">
              <NavLinks isAuthenticated={isAuthenticated} />
            </div>

            {/* Right: Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={toggleDarkMode} 
                className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-700">
                  <NotificationBell hasUnread={true} />
                  <UserMenu />
                </div>
              ) : (
                <div className="flex items-center space-x-4 pl-4 border-l border-slate-200 dark:border-slate-700">
                  <Link 
                    to="/login" 
                    className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-2 py-1"
                  >
                    Log in
                  </Link>
                  <CTAButton />
                </div>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center space-x-3">
              <button 
                onClick={toggleDarkMode} 
                className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 rounded-full"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              {isAuthenticated && (
                <NotificationBell hasUnread={true} />
              )}
              <button 
                onClick={openDrawer} 
                className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 focus:outline-none"
                aria-label="Open menu"
                aria-expanded="false"
              >
                <Menu size={24} />
              </button>
            </div>
            
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay Portal Component */}
      <MobileDrawer />
    </>
  );
}
