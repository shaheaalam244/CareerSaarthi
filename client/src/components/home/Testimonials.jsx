import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Rahul Verma",
    city: "Lucknow",
    role: "BCA Student",
    content: "CareerSarthi helped me realize that I was more suited for UI/UX than development. The roadmap is incredible!",
    stars: 5
  },
  {
    name: "Anjali Singh",
    city: "Kanpur",
    role: "Commerce Graduate",
    content: "I was confused about MBA vs Digital Marketing. The AI assessment gave me clarity and a clear path forward.",
    stars: 5
  },
  {
    name: "Priya Sharma",
    city: "Noida",
    role: "B.Tech Final Year",
    content: "The salary insights are very realistic for freshers in India. Found my current internship through the jobs portal here.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Hear From Our <span className="text-primary-600 dark:text-primary-400">Successful Students</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-900 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-600 dark:text-slate-300 italic mb-6 leading-relaxed">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{review.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500">{review.role} • {review.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
