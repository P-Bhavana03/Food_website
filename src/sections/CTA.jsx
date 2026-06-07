import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export const CTA = () => {
  return (
    <section className="py-36 px-16 bg-white relative z-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1440px] mx-auto bg-gray-950 rounded-[4rem] py-24 px-16 lg:px-28 overflow-hidden relative shadow-[0_80px_150px_-40px_rgba(0,0,0,0.4)] border border-white/5"
      >
        {/* Animated Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-accent-yellow/5 rounded-full blur-[180px] animate-pulse-slow" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Left Column: Heading and Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight font-display">
              Ready to Taste{' '}
              <span className="text-primary italic font-display">
                Perfection?
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl leading-relaxed font-medium">
              Join our exclusive culinary club and get 20% off your first
              reservation. Be the first to experience our seasonal reveals.
            </p>
          </div>

          {/* Right Column: Subscription Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
              <div className="flex-grow">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-base text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all duration-500 backdrop-blur-md"
                />
              </div>
              <button className="btn-primary py-5 px-8 text-base flex items-center justify-center gap-2 whitespace-nowrap shadow-xl shadow-primary/25 font-black uppercase tracking-wider hover:scale-103 active:scale-97 transition-all duration-500 rounded-2xl">
                Get Started <Send size={18} />
              </button>
            </div>
            
            <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] text-left">
              * Limited time offer. T&C Apply.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
