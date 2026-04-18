import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Sparkles, Target } from 'lucide-react';

const ANALYSIS_STEPS = [
  { icon: <Brain />, text: "Analyzing your personality traits..." },
  { icon: <Cpu />, text: "Processing skill-market alignment..." },
  { icon: <Target />, text: "Evaluating career demand in your region..." },
  { icon: <Sparkles />, text: "Generating custom roadmaps for you..." }
];

export default function Processing() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < ANALYSIS_STEPS.length - 1) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 1200);

    // Navigate to results after 5 seconds
    const finalTimer = setTimeout(() => {
      navigate('/results');
    }, 5500);

    return () => {
      clearInterval(timer);
      clearTimeout(finalTimer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 flex flex-col items-center justify-center p-6 text-center">
      
      {/* Central Animated Logo/Icon */}
      <div className="relative mb-12">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 rounded-[2rem] bg-gradient-to-tr from-primary-600 to-indigo-500 shadow-2xl flex items-center justify-center text-white"
        >
          <Cpu size={64} />
        </motion.div>
        
        {/* Orbiting dots */}
        {[0, 90, 180, 270].map((degree, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-dashed border-primary-200 dark:border-primary-800 rounded-full"
            style={{ margin: '-20px' }}
          >
            <div className={`absolute w-3 h-3 bg-primary-500 rounded-full`} style={{ 
              top: '50%', 
              left: '100%', 
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 15px rgba(37, 99, 235, 0.5)'
            }}></div>
          </motion.div>
        ))}
      </div>

      {/* Progress Text */}
      <div className="max-w-md w-full">
        <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-900 dark:text-white mb-8">
          AI is Architecting <br /> your <span className="text-primary-600">Dream Career</span>
        </h2>
        
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center justify-center gap-4 text-slate-600 dark:text-slate-300 font-medium"
            >
              <div className="text-primary-600 dark:text-primary-400">
                {ANALYSIS_STEPS[currentStep].icon}
              </div>
              {ANALYSIS_STEPS[currentStep].text}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Fake Progress Bar */}
        <div className="mt-12 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5.5, ease: "linear" }}
            className="h-full bg-primary-600"
          />
        </div>
      </div>
    </div>
  );
}
