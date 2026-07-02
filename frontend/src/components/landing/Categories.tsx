import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, Paintbrush, Zap, Home, Truck, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  { name: 'Electricians', icon: <Zap className="w-8 h-8" />, count: '2.5k+ Workers' },
  { name: 'Plumbers', icon: <Wrench className="w-8 h-8" />, count: '1.8k+ Workers' },
  { name: 'Painters', icon: <Paintbrush className="w-8 h-8" />, count: '3.1k+ Workers' },
  { name: 'House Maids', icon: <Home className="w-8 h-8" />, count: '5k+ Workers' },
  { name: 'Delivery Staff', icon: <Truck className="w-8 h-8" />, count: '4.2k+ Workers' },
  { name: 'Security Guards', icon: <Shield className="w-8 h-8" />, count: '2.9k+ Workers' },
];

export const Categories = () => {
  return (
    <section className="py-24 md:py-32 bg-background dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              Explore Top Categories
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Find exactly what you need from our comprehensive list of skilled and unskilled labour categories.
            </p>
          </div>
          <Link to="/jobs" className="mt-6 md:mt-0 text-green-600 dark:text-green-500 font-semibold hover:underline text-lg flex items-center gap-2">
            View All Categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Link to="/jobs" className="block h-full group">
                <Card className="border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-green-500 dark:hover:border-green-500 transition-all bg-white dark:bg-slate-950 text-center h-full hover:-translate-y-1">
                  <CardContent className="p-10 flex flex-col items-center justify-center space-y-6">
                    <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-green-100 dark:group-hover:bg-green-900/30 group-hover:text-green-600 dark:group-hover:text-green-400 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors">{category.name}</h3>
                      <p className="text-sm font-medium text-slate-500 mt-2">{category.count}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
