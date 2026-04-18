import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Is CareerSarthi free?",
    answer: "Yes, our core career assessment and roadmap features are 100% free for students."
  },
  {
    question: "How accurate are the AI recommendations?",
    answer: "Our AI is trained on thousands of career data points and job market trends in India, providing over 90% satisfaction rate among users."
  },
  {
    question: "Can beginners use this?",
    answer: "Absolutely! CareerSarthi is designed specifically for students and early-career professionals looking for their first break."
  },
  {
    question: "Is Hindi supported?",
    answer: "Yes, our assessment is designed to be easy to understand for students from both English and Hindi medium backgrounds."
  },
  {
    question: "Will I get job suggestions?",
    answer: "Yes, once you receive your career recommendation, we show you active job and internship openings in that field."
  }
];

function FAQItem({ question, answer, isOpen, toggle }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 last:border-0">
      <button
        onClick={toggle}
        className="flex justify-between items-center w-full py-6 text-left group focus:outline-none"
      >
        <span className="text-lg font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-slate-400 group-hover:text-primary-500"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-white dark:bg-dark-800 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Frequently Asked <span className="text-primary-600 dark:text-primary-400">Questions</span>
          </h2>
        </div>

        <div className="glass-card border-slate-100 dark:border-slate-800 px-8 py-2">
          {faqs.map((faq, idx) => (
            <FAQItem 
              key={idx} 
              question={faq.question} 
              answer={faq.answer} 
              isOpen={openIndex === idx}
              toggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
