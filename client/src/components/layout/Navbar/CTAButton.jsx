import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CTAButton({ isMobile = false, onClick }) {
  // subtle pulse every 10s: we can approximate with infinite keyframes, but simple hover scale is safer and cleaner. 
  // Let's add a subtle continuous breathing effect to the shadow itself via tailwind or framer motion.
  
  return (
    <Link 
      to="/assessment" 
      onClick={onClick}
      className={`focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-500 rounded-full font-semibold ${
        isMobile ? 'block w-full text-center' : 'inline-block'
      }`}
    >
      <motion.div
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        animate={{
          boxShadow: [
            "0px 4px 14px 0px rgba(249, 115, 22, 0.4)",
            "0px 4px 20px 0px rgba(249, 115, 22, 0.6)",
            "0px 4px 14px 0px rgba(249, 115, 22, 0.4)"
          ]
        }}
        transition={{
          boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          scale: { type: "spring", stiffness: 400, damping: 10 }
        }}
        className={`bg-accent-500 hover:bg-accent-600 text-white rounded-full transition-colors duration-300 ${
          isMobile ? 'py-3 px-6 text-lg' : 'px-6 py-2.5 text-sm'
        }`}
      >
        Start Free Assessment
      </motion.div>
    </Link>
  );
}
