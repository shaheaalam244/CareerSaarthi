import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react'; // Using Compass as a representation of Sarthi (Guide)

export default function Logo({ onClick }) {
  return (
    <Link 
      to="/" 
      onClick={onClick}
      className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
      aria-label="CareerSarthi Home"
    >
      <motion.div
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="flex items-center justify-center text-primary-600 dark:text-primary-500"
      >
        <Compass size={28} strokeWidth={2.5} />
      </motion.div>
      <div className="text-2xl font-heading font-bold tracking-tight">
        <span className="text-primary-600 dark:text-primary-500 relative inline-block">
          Career
          {/* Subtle shimmer effect on hover */}
          <span className="absolute inset-0 bg-white/30 dark:bg-white/10 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300"></span>
        </span>
        <span className="text-slate-900 dark:text-white">Sarthi</span>
      </div>
    </Link>
  );
}
