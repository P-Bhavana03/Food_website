import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Play, Star, ArrowRight } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef(null);
  const foodImageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.floating-element', {
        y: -30,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        stagger: 0.3,
      });

      gsap.to(foodImageRef.current, {
        rotation: 360,
        duration: 50,
        repeat: -1,
        ease: 'none',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-48 pb-32 overflow-hidden bg-[#FFF9F5]"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent blur-[120px] opacity-60" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-accent-yellow/10 rounded-full blur-[150px]" />

      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 bg-primary/10 text-primary rounded-full mb-10 border border-primary/10"
          >
            <Star size={16} className="fill-primary" />
            <span className="text-sm font-bold uppercase tracking-wider">
              Award Winning Restaurant
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl lg:text-[100px] font-bold leading-[0.95] mb-10 font-display"
          >
            Taste the <span className="text-gradient italic">Art</span> <br />
            of Exquisite <br />
            <span className="relative inline-block mt-4">
              Dining
              <svg
                className="absolute -bottom-4 left-0 w-full h-4 text-primary/20"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 25 0 50 5 T 100 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl text-gray-500 mb-12 max-w-xl leading-relaxed font-medium"
          >
            Experience a symphony of flavors where tradition meets innovation.
            Crafted with passion, served with excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-10"
          >
            <button className="btn-primary px-12 py-5 text-lg shadow-2xl shadow-primary/40 group">
              Explore Menu
              <ArrowRight
                className="inline-block ml-3 group-hover:translate-x-2 transition-transform"
                size={22}
              />
            </button>
            <button className="flex items-center gap-4 font-bold text-lg group">
              <span className="w-16 h-16 flex items-center justify-center bg-white rounded-full shadow-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 scale-100 group-hover:scale-110">
                <Play fill="currentColor" size={20} className="ml-1" />
              </span>
              Watch Story
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-20 flex items-center gap-12"
          >
            <div className="flex flex-col">
              <span className="text-4xl font-bold font-display">12k+</span>
              <span className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Happy Clients</span>
            </div>
            <div className="w-px h-16 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-4xl font-bold font-display">4.9/5</span>
              <span className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">
                Average Rating
              </span>
            </div>
          </motion.div>
        </div>

        <div className="relative flex justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[600px] h-[600px]"
          >
            <div className="absolute -inset-20 bg-gradient-to-tr from-primary/30 to-accent-yellow/20 rounded-full blur-[100px] -z-10 animate-pulse" />
            <div className="w-full h-full rounded-full border-[24px] border-white/80 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] overflow-hidden backdrop-blur-sm">
              <img
                ref={foodImageRef}
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1200"
                alt="Signature Dish"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating elements */}
            <motion.div 
              className="floating-element absolute -top-10 -left-10 z-20 glass-card p-6 flex items-center gap-4 shadow-2xl"
            >
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                🥗
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-tighter">Fresh Organic</p>
                <p className="text-xs text-gray-500 font-bold">100% Natural</p>
              </div>
            </motion.div>

            <motion.div 
              className="floating-element absolute -bottom-10 right-10 z-20 glass-card p-6 flex items-center gap-4 shadow-2xl"
            >
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner">
                $12
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-tighter">Best Price</p>
                <p className="text-xs text-gray-500 font-bold">Daily Offer</p>
              </div>
            </motion.div>

            <motion.div 
              className="floating-element absolute top-1/2 -right-16 z-20 glass-card p-6 flex flex-col gap-3 items-center shadow-2xl"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-lg"
                  >
                    <img
                      src={`https://i.pravatar.cc/150?img=${i + 20}`}
                      alt="User"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs font-black uppercase tracking-tighter mt-1 italic text-primary">Join 12k+ Foodies</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
