import { motion } from 'framer-motion';
import { Brain, MapPin, Target, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: <Brain size={24} className="text-primary-500" />,
    title: "AI Career Matching",
    description: "Our advanced algorithm analyzes your skills and interests to find the perfect career fit.",
    color: "bg-primary-50 dark:bg-primary-900/20"
  },
  {
    icon: <TrendingUp size={24} className="text-emerald-500" />,
    title: "Real Salary Insights",
    description: "Get accurate, up-to-date salary expectations for different roles specifically in India.",
    color: "bg-emerald-50 dark:bg-emerald-900/20"
  },
  {
    icon: <Target size={24} className="text-accent-500" />,
    title: "Free Skill Roadmaps",
    description: "Step-by-step learning paths showing you exactly what to learn to get hired.",
    color: "bg-accent-50 dark:bg-accent-900/20"
  },
  {
    icon: <MapPin size={24} className="text-purple-500" />,
    title: "Job Opportunities by City",
    description: "Find out which companies are hiring for your chosen career in your preferred location.",
    color: "bg-purple-50 dark:bg-purple-900/20"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Why Students Choose CareerSarthi
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Built specifically for students who need practical guidance, not generic advice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 border border-slate-200/60 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
