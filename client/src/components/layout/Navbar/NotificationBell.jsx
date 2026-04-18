import { Bell } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotificationBell({ hasUnread = true }) {
  return (
    <button className="relative p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-full">
      <motion.div
        whileHover={{ rotate: [0, -15, 15, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Bell size={22} />
      </motion.div>
      
      {/* Unread dot */}
      {hasUnread && (
        <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-dark-900 rounded-full"></span>
      )}
    </button>
  );
}
