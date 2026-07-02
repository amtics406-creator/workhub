import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background dark:bg-slate-900">
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-slate-900 dark:text-white">
            Ready to transform the way you work?
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
            Join the fastest growing labour marketplace in India. Sign up today and get started in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-green-600 text-white hover:bg-green-700 px-8 py-6 rounded-xl text-lg font-semibold w-full sm:w-auto transition-transform hover:scale-105">
              <Link to="/register">Create an Account</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-slate-300 text-slate-900 dark:border-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 px-8 py-6 rounded-xl text-lg font-semibold w-full sm:w-auto transition-transform hover:scale-105 bg-white dark:bg-transparent">
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
