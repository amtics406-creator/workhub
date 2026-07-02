import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Clock, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-green-600" />,
    title: 'Verified Professionals',
    description: 'Every worker undergoes a rigorous background check.',
  },
  {
    icon: <Zap className="w-6 h-6 text-green-600" />,
    title: 'Instant Booking',
    description: 'Find and book the right talent in minutes, not days.',
  },
  {
    icon: <Clock className="w-6 h-6 text-green-600" />,
    title: 'Real-time Tracking',
    description: 'Track your worker\'s location in real-time.',
  },
  {
    icon: <Star className="w-6 h-6 text-green-600" />,
    title: 'Transparent Ratings',
    description: 'Make informed decisions based on genuine reviews.',
  },
];

export const Features = () => {
  return (
    <section className="py-12 bg-background dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 text-slate-900 dark:text-white">
            Why choose <span className="text-green-600">WorkHub?</span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            We provide a premium, seamless experience for both employers and workers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow bg-slate-50 dark:bg-slate-900 h-full">
                <CardHeader className="p-4 pb-2">
                  <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
