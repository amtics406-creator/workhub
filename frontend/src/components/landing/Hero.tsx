import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/jobs');
  };

  return (
    <div className="relative overflow-hidden bg-background dark:bg-slate-950 min-h-screen flex items-center pt-20">

      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-semibold mb-8 border border-green-200 dark:border-green-800/50">
              New: Verified Skill Badges Available Now
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
              Find the perfect <span className="text-green-600 dark:text-green-500">talent</span> for your next project.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Connect instantly with verified professionals, skilled workers, and daily wage labour across India. Fast, reliable, and secure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="w-full max-w-3xl mx-auto mt-10"
          >
            <form onSubmit={handleSearch} className="glass-panel p-2 md:p-3 rounded-2xl flex flex-col md:flex-row items-center gap-3">
              <div className="flex-1 flex items-center bg-white dark:bg-slate-950 rounded-xl px-4 py-3 w-full border border-slate-200 dark:border-slate-800 focus-within:ring-2 ring-green-500/20 transition-all">
                <Search className="w-5 h-5 text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="What service are you looking for?" 
                  className="bg-transparent border-none outline-none text-slate-900 dark:text-white w-full placeholder:text-slate-500 font-medium"
                />
              </div>
              <div className="flex-1 flex items-center bg-white dark:bg-slate-950 rounded-xl px-4 py-3 w-full border border-slate-200 dark:border-slate-800 focus-within:ring-2 ring-green-500/20 transition-all">
                <MapPin className="w-5 h-5 text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Location (e.g., Mumbai)" 
                  className="bg-transparent border-none outline-none text-slate-900 dark:text-white w-full placeholder:text-slate-500 font-medium"
                />
              </div>
              <Button type="submit" size="lg" className="w-full md:w-auto px-8 py-6 rounded-xl text-lg font-semibold h-auto shadow-sm">
                Search
              </Button>
            </form>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span>Popular searches:</span>
              {['Electricians', 'Plumbers', 'Carpenters', 'Painters'].map((item) => (
                <Link key={item} to="/jobs" className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors text-slate-700 dark:text-slate-300">
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-200 dark:border-slate-800 mt-16"
          >
            {[
              { label: 'Verified Workers', value: '50k+' },
              { label: 'Jobs Completed', value: '1M+' },
              { label: 'Cities Covered', value: '150+' },
              { label: 'Average Rating', value: '4.8/5' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</div>
                <div className="text-slate-500 font-medium text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
