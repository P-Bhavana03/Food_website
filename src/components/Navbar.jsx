import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { cn } from '../utils/cn';

export const Navbar = () => {
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Categories', href: '#categories' },
    { name: 'Specials', href: '#specials' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-[999] flex justify-center p-8 pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          'pointer-events-auto transition-all duration-700 flex items-center justify-between px-10 py-5 rounded-full border border-white/40 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden',
          'bg-white/30 backdrop-blur-xl w-full max-w-[1440px]',
        )}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/30 transform transition-transform hover:rotate-12">
            <UtensilsCrossed size={22} />
          </div>
          <span className="text-3xl font-bold font-display tracking-tight whitespace-nowrap">
            Savory<span className="text-primary">Bite</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[15px] font-bold text-gray-800 hover:text-primary transition-all duration-300 relative group uppercase tracking-widest"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-8">
          <button className="relative p-3 hover:bg-primary/5 rounded-full transition-all duration-300 group">
            <ShoppingCart
              size={24}
              className="text-gray-800 group-hover:text-primary"
            />
            <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-white text-[11px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-lg">
              3
            </span>
          </button>
          <button className="btn-primary py-3.5 px-10 text-[15px] font-black uppercase tracking-widest whitespace-nowrap shadow-xl shadow-primary/20 hover:shadow-primary/40">
            Order Now
          </button>
        </div>
      </motion.nav>
    </div>
  );
};
