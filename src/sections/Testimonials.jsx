import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophia Anderson',
    role: 'Food Critic',
    content:
      'The attention to detail in both presentation and flavor is unparalleled. A truly Michelin-star worthy experience.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
  },
  {
    name: 'James Wilson',
    role: 'Regular Guest',
    content:
      "Every visit is a new adventure. The Chef's specials never cease to amaze me with their innovative combinations.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Travel Blogger',
    content:
      'From the glassmorphic UI of their booking system to the actual food, everything feels premium and futuristic.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  },
];

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-48 bg-[#FFF9F5] relative z-20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/5 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-16">
        <div className="flex items-end justify-between mb-32">
          <div className="max-w-2xl space-y-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary font-black tracking-[0.5em] uppercase text-sm"
            >
              Guest Experiences
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl lg:text-6xl font-bold font-display leading-[1.1] tracking-tight"
            >
              What Our Guests <br />{' '}
              <span className="text-gradient italic">Believe In</span>
            </motion.h2>
          </div>
          <div className="flex flex-col items-end gap-4 mb-4">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="text-yellow-400 fill-yellow-400 shadow-xl"
                  size={24}
                />
              ))}
            </div>
            <span className="font-black text-xl tracking-tighter uppercase text-gray-950">
              5.0 Perfect Rating
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.2,
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -15 }}
              className="glass-card p-10 flex flex-col gap-8 relative group shadow-[0_15px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_35px_70px_rgba(255,126,95,0.15)] border-white/60 bg-white/70 hover:bg-white transition-all duration-700 min-h-[340px] overflow-hidden"
            >
              {/* Background glowing blob */}
              <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent-yellow/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-[1.5s] -z-10" />

              {/* Top-right decorative quote marks */}
              <div className="absolute top-8 right-8 text-primary/5 group-hover:text-primary/12 transition-all duration-[1.2s] transform group-hover:rotate-[360deg] group-hover:scale-115 pointer-events-none">
                <Quote size={60} className="fill-current" />
              </div>

              {/* Profile Details at Top */}
              <div className="flex items-center gap-5 relative z-10">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-sm transition-all duration-700 group-hover:scale-105 group-hover:border-primary">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-bold text-lg tracking-tight text-gray-900 leading-none">
                    {t.name}
                  </h4>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none pt-0.5">
                    {t.role}
                  </p>
                  
                  {/* Gold Stars */}
                  <div className="flex gap-0.5 pt-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="text-amber-400 fill-amber-400"
                        size={11}
                      />
                    ))}
                  </div>
                </div>

              </div>

              {/* Review Content */}
              <p className="text-xl text-gray-600 leading-relaxed italic relative z-10 font-medium">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
