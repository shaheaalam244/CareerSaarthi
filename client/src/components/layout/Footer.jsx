import { Link } from 'react-router-dom';
import { Compass, Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-slate-200 dark:border-slate-800 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <Compass className="text-primary-600 dark:text-primary-500 group-hover:rotate-45 transition-transform duration-300" size={24} />
              <span className="text-xl font-heading font-bold tracking-tight text-slate-900 dark:text-white">
                Career<span className="text-primary-600 dark:text-primary-500">Sarthi</span>
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
              AI-driven career guidance built for the students of India. 
              Helping you discover, plan, and reach your true potential.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-slate-50 dark:bg-dark-800 rounded-full text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-50 dark:bg-dark-800 rounded-full text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-50 dark:bg-dark-800 rounded-full text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Product</h3>
            <ul className="space-y-4">
              <li><Link to="/assessment" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Assessment</Link></li>
              <li><Link to="/careers" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Careers</Link></li>
              <li><Link to="/jobs" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Jobs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><Link to="/faq" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">FAQ</Link></li>
              <li><Link to="/blog" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Blog</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            © {new Date().getFullYear()} CareerSarthi. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
             <Link to="/privacy" className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">Privacy</Link>
             <Link to="/terms" className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">Terms</Link>
             <Link to="/sitemap" className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
