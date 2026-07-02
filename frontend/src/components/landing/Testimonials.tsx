import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Construction Contractor',
    content: 'WorkHub has completely transformed how I hire daily wage workers. I can now find reliable masons and helpers within hours instead of days.',
    image: 'https://i.pravatar.cc/150?img=11',
  },
  {
    name: 'Priya Sharma',
    role: 'Home Owner',
    content: 'I needed an electrician urgently for a major fault. Found a highly rated professional on WorkHub who arrived in 30 minutes. Exceptional service!',
    image: 'https://i.pravatar.cc/150?img=5',
  },
  {
    name: 'Amit Patel',
    role: 'Verified Plumber',
    content: 'Since joining WorkHub, my daily earnings have increased by 40%. The platform connects me directly with clients and ensures timely payments.',
    image: 'https://i.pravatar.cc/150?img=12',
  },
];

export const Testimonials = () => {
  return (
    <section className="py-12 bg-background dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-slate-900 dark:text-white">
            Trusted by Thousands
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Hear from the people who use WorkHub every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl relative border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="text-4xl text-green-100 dark:text-green-900/40 absolute top-4 right-6 font-serif group-hover:text-green-200 transition-colors">"</div>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-6 relative z-10 leading-relaxed">
                {testimonial.content}
              </p>
              <div className="flex items-center gap-3">
                <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover border-2 border-green-100 dark:border-green-900" />
                <div>
                  <h4 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-green-700 transition-colors">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
