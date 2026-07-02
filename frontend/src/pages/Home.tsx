import React from 'react';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Categories } from '@/components/landing/Categories';
import { Testimonials } from '@/components/landing/Testimonials';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen font-sans bg-slate-50 dark:bg-slate-950">
      <Hero />
      <Features />
      <Categories />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
