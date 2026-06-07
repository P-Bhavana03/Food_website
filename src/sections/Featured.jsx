import React from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Heart } from 'lucide-react';

const foods = [
  {
    id: 1,
    name: 'Gourmet Salmon Bowl',
    price: '24.00',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
    category: 'Healthy'
  },
  {
    id: 2,
    name: 'Truffle Pasta Delight',
    price: '28.00',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    category: 'Main Course'
  },
  {
    id: 3,
    name: 'Premium Wagyu Steak',
    price: '45.00',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&q=80&w=800',
    category: 'Signature'
  },
  {
    id: 4,
    name: 'Mediterranean Salad',
    price: '18.00',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    category: 'Appetizer'
  }
];

export const Featured = () => {
  return (
    <section id="menu" className="py-48 bg-white relative z-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-16">
        <div className="flex items-end justify-between mb-28">
          <div className="space-y-6 max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-black tracking-[0.4em] uppercase text-sm"
            >
              Curated for you
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-6xl font-bold font-display leading-[1.1]"
            >
              Featured Dishes
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-6 text-xl font-black text-gray-300 hover:text-primary transition-all duration-500 uppercase tracking-widest"
          >
            View Entire Menu
            <div className="w-16 h-16 rounded-full border-2 border-gray-100 flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-sm group-hover:shadow-primary/30">
              <Plus size={28} />
            </div>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {foods.map((food, i) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -25 }}
              className="flex flex-col h-full group"
            >
              <div className="relative aspect-[10/12] overflow-hidden rounded-[4rem] mb-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)] group-hover:shadow-[0_60px_120px_-20px_rgba(255,126,95,0.3)] transition-all duration-700">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-115"
                />
                
                <div className="absolute top-8 right-8">
                  <button className="w-14 h-14 bg-white/95 backdrop-blur-xl rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-all duration-500 shadow-2xl hover:scale-110 active:scale-90">
                    <Heart size={24} className="fill-current group-hover:fill-red-500" />
                  </button>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/95 backdrop-blur-2xl p-5 rounded-[2rem] flex items-center justify-between shadow-2xl border border-white/20">
                    <div className="flex items-center gap-2">
                      <Star size={18} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-base font-black tracking-tighter">{food.rating}</span>
                    </div>
                    <span className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">{food.category}</span>
                  </div>
                </div>
              </div>

              <div className="px-6 flex flex-col flex-1 space-y-4">
                <h3 className="text-2xl font-bold font-display leading-tight group-hover:text-primary transition-colors duration-500 line-clamp-1">{food.name}</h3>
                <div className="flex items-center justify-between pt-4 mt-auto">
                  <p className="text-3xl font-black text-gradient tracking-tighter">${food.price}</p>
                  <button className="w-16 h-16 bg-gray-950 text-white rounded-[1.75rem] flex items-center justify-center hover:bg-primary transition-all duration-700 shadow-2xl hover:shadow-primary/40 hover:rotate-90">
                    <Plus size={32} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
