import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Quote } from 'lucide-react';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const specials = [
  {
    title: 'Signature Lobster Thermidor',
    description:
      'Experience the ultimate luxury with our creamy, cognac-infused lobster served with a golden Gruyère crust.',
    image:
      'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&q=80&w=1200',
    chef: 'Marco Pierre White',
  },
  {
    title: 'Deconstructed Berry Tart',
    description:
      'A modern take on a classic dessert, featuring hand-picked wild berries and Madagascar vanilla bean cream.',
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=1200',
    chef: 'Gordon Ramsay',
  },
];

export const ChefSpecials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.special-card', {
        y: 100,
        opacity: 0,
        stagger: 0.6,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="specials"
      ref={sectionRef}
      className="py-48 bg-white relative z-20"
    >
      <div className="max-w-[1440px] mx-auto px-16">
        <div className="text-center mb-32 space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-black tracking-[0.5em] uppercase text-sm"
          >
            Culinary Excellence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-6xl lg:text-7xl font-bold italic font-display leading-[1.1]"
          >
            Chef's Masterpieces
          </motion.h2>
        </div>

        <div className="space-y-64">
          {specials.map((special, i) => (
            <div
              key={i}
              className={cn(
                'special-card flex flex-col items-center gap-24 lg:gap-40',
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse',
              )}
            >
              <div className="flex-1 relative group">
                <div className="absolute -inset-12 bg-primary/5 rounded-[4rem] rotate-3 transition-transform duration-1000 group-hover:rotate-6 shadow-inner" />
                <div className="relative overflow-hidden rounded-[3.5rem] aspect-[4/3] lg:aspect-video shadow-[0_60px_120px_-20px_rgba(0,0,0,0.18)]">
                  <img
                    src={special.image}
                    alt={special.title}
                    className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 flex items-end p-12">
                    <div className="space-y-1">
                      <p className="text-white text-xl font-display italic">
                        Signature Creation
                      </p>
                      <p className="text-white/70 text-base font-bold uppercase tracking-widest">
                        Chef {special.chef}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-10 max-w-2xl">
                <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary shadow-inner transform -rotate-12 group-hover:rotate-0 transition-transform duration-700">
                  <Quote size={36} />
                </div>
                <div className="space-y-6">
                  <h3 className="text-5xl lg:text-6xl font-bold leading-[1.1] font-display">
                    {special.title}
                  </h3>
                  <p className="text-xl text-gray-400 leading-relaxed italic font-medium">
                    "{special.description}"
                  </p>
                </div>
                <div className="flex items-center gap-10 pt-4">
                  <button className="btn-primary px-12 py-5 text-lg shadow-2xl shadow-primary/30 uppercase font-black tracking-widest">
                    Reserve Table
                  </button>
                  <button className="group font-black text-lg flex items-center gap-4 tracking-tighter hover:text-primary transition-all duration-300">
                    Discover the journey
                    <div className="w-10 h-10 rounded-full border-2 border-gray-100 flex items-center justify-center group-hover:translate-x-3 transition-all duration-500 group-hover:border-primary group-hover:text-primary">
                      <ArrowRight size={20} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
