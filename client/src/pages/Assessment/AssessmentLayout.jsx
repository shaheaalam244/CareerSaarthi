import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';

export default function AssessmentLayout({ 
  children, 
  currentStep, 
  totalSteps, 
  onNext, 
  onPrev, 
  isValid = true,
  isLoading = false,
  isLastStep = false
}) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-900 pt-24 pb-12 flex flex-col items-center">
      <div className="max-w-3xl w-full px-4">
        
        {/* Progress Header */}
        <div className="mb-10 w-full">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary-600 to-indigo-500 rounded-full"
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white dark:bg-dark-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 md:p-12 mb-8 min-h-[400px]">
          {children}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center gap-4">
          {currentStep > 1 ? (
            <Button 
              variant="outline" 
              onClick={onPrev}
              type="button"
              className="px-8"
              disabled={isLoading}
            >
              <ArrowLeft size={18} className="mr-2" /> Previous
            </Button>
          ) : <div />}

          <Button 
            variant={isLastStep ? "secondary" : "primary"}
            onClick={onNext}
            type="button"
            className="px-10 h-14"
            disabled={!isValid || isLoading}
            isLoading={isLoading}
          >
            {isLastStep ? 'Analyze My Profile' : 'Next Step'} 
            {!isLastStep && <ArrowRight size={18} className="ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
