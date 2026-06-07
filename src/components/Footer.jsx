import React from 'react';
import {
  UtensilsCrossed,
  Instagram,
  Twitter,
  Facebook,
  ArrowUp,
} from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white pt-24 pb-8 border-t border-primary/5 relative z-20">
      <div className="max-w-[1440px] mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-16">
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl">
                <UtensilsCrossed size={28} />
              </div>
              <span className="text-3xl font-bold font-display tracking-tight">
                Savory<span className="text-primary">Bite</span>
              </span>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed font-medium">
              Redefining the art of dining with modern culinary techniques and
              premium ingredients. Experience luxury on every plate.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-14 h-14 rounded-2xl border-2 border-gray-100 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-500 shadow-sm"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="font-bold text-2xl font-display uppercase tracking-widest text-gray-900">
              Explore
            </h4>
            <ul className="space-y-5">
              {['Menu', 'Chef Specials', 'Our Story', 'Gallery'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 text-lg hover:text-primary transition-colors duration-300 font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-bold text-2xl font-display uppercase tracking-widest text-gray-900">
              Support
            </h4>
            <ul className="space-y-5">
              {['Reservations', 'Private Events', 'Gift Cards', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-500 text-lg hover:text-primary transition-colors duration-300 font-medium"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-bold text-2xl font-display uppercase tracking-widest text-gray-900">
              Visit Us
            </h4>
            <ul className="space-y-5 text-gray-500 text-lg font-medium">
              <li>123 Gourmet Street</li>
              <li>Culinary District, NY 10001</li>
              <li>Monday - Sunday</li>
              <li>11:00 AM - 11:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-[0.2em]">
            © 2026 SavoryBite. All rights reserved. Made with ❤️ for food
            lovers.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-sm font-black text-gray-400 hover:text-primary transition-all duration-500 uppercase tracking-widest"
          >
            Back to Top
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-primary/40">
              <ArrowUp size={20} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
