import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-white dark:bg-dark-800 transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-600 to-indigo-700 dark:from-primary-700 dark:to-indigo-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 relative z-10 max-w-3xl mx-auto leading-tight">
            Still Confused About Your Career?
          </h2>
          <p className="text-xl text-primary-50 mb-10 relative z-10 max-w-2xl mx-auto opacity-90">
            Get clarity in minutes with AI-powered career guidance designed for the future of India.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/assessment">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-accent-500/30 transition-all flex items-center justify-center gap-2"
              >
                Start Free Assessment <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link to="/careers">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md rounded-full font-bold text-lg transition-all"
              >
                Explore Careers
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
