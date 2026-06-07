import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pizza, Utensils, Coffee, Dessert, Soup } from 'lucide-react';
import { cn } from '../utils/cn';

const categories = [
  { name: 'Pizza', icon: Pizza, count: 12 },
  { name: 'Burgers', icon: Utensils, count: 8 },
  { name: 'Coffee', icon: Coffee, count: 15 },
  { name: 'Desserts', icon: Dessert, count: 10 },
  { name: 'Soups', icon: Soup, count: 6 },
];

const categoryData = {
  Pizza: [
    {
      name: 'Artisanal Margherita Basilico',
      description: 'Heirloom tomatoes, fresh buffalo mozzarella, virgin olive oil, and organic basil.',
      price: '18.50',
      rating: '4.9',
      tag: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Truffle Mushroom Bianca',
      description: 'Wild porcini mushrooms, white truffle oil, fontina cheese, and fresh arugula.',
      price: '24.00',
      rating: '4.8',
      tag: 'Chef Special',
      image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Spicy Soppressata & Hot Honey',
      description: 'Calabrian chili paste, cured salami, shredded mozzarella, and hot honey drizzle.',
      price: '21.00',
      rating: '4.9',
      tag: 'Spicy',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800'
    }
  ],
  Burgers: [
    {
      name: 'The Wagyu Gold Standard',
      description: 'Dry-aged wagyu beef, black truffle aioli, aged white cheddar, on toasted brioche.',
      price: '22.00',
      rating: '5.0',
      tag: 'Premium',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Crispy Avocado & Herb Club',
      description: 'Panko-crusted free-range chicken breast, smashed avocado, buttermilk herb spread, spicy slaw.',
      price: '18.00',
      rating: '4.7',
      tag: 'Crunchy',
      image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Smoky BBQ Brisket Burger',
      description: 'Aged double beef patty, slow-smoked beef brisket, crispy onion rings, hickory BBQ.',
      price: '20.00',
      rating: '4.9',
      tag: 'Smoky',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
    }
  ],
  Coffee: [
    {
      name: 'Single-Origin Madagascar Latte',
      description: 'Double shot of Ethiopian espresso, steamed organic oat milk, vanilla bean paste.',
      price: '7.50',
      rating: '4.8',
      tag: 'Signature',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Salted Caramel Rosemary Macchiato',
      description: 'Espresso macchiato layered with house-made salted caramel and a fresh rosemary sprig.',
      price: '8.00',
      rating: '4.9',
      tag: 'Sweet & Salty',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Nitro Citrus Cold Brew Tonic',
      description: 'Nitrogen-infused cold brew espresso, tonic water, and a fresh blood orange wheel.',
      price: '6.50',
      rating: '4.6',
      tag: 'Refreshing',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800'
    }
  ],
  Desserts: [
    {
      name: 'Matcha Fondant Lava Cake',
      description: 'Uji matcha infused white chocolate cake with a molten center, black sesame ice cream.',
      price: '14.00',
      rating: '4.9',
      tag: 'Warm Delight',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Mango Passion Fruit Pavlova',
      description: 'Light meringue nest, vanilla bean whipped ganache, mango passion fruit glaze.',
      price: '12.00',
      rating: '4.8',
      tag: 'Tropical',
      image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Pistachio Mille-Feuille',
      description: 'Crisp caramelized puff pastry sheets, roasted pistachio diplomat cream, gold leaf.',
      price: '15.00',
      rating: '5.0',
      tag: 'Artisan',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800'
    }
  ],
  Soups: [
    {
      name: 'Roasted Butternut Squash Velvet',
      description: 'Slow-roasted butternut squash, maple creme fraiche, toasted pepitas, sage oil.',
      price: '11.00',
      rating: '4.7',
      tag: 'Cozy',
      image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Tuscan Charred Tomato Bisque',
      description: 'Fire-roasted Roma tomatoes, garlic-infused extra virgin olive oil, sourdough points.',
      price: '10.00',
      rating: '4.8',
      tag: 'Classic',
      image: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Rustic Caramelized French Onion',
      description: 'Rich cognac-infused beef broth, caramelized sweet onions, thick gruyere gratin.',
      price: '13.00',
      rating: '4.9',
      tag: 'Rich Flavor',
      image: 'https://images.unsplash.com/photo-1620418029653-8d0782cc6868?auto=format&fit=crop&q=80&w=800'
    }
  ]
};

export const Categories = () => {
  const [active, setActive] = useState('Pizza');

  return (
    <section
      id="categories"
      className="py-48 bg-[#FFF9F5] relative overflow-hidden z-20"
    >
      {/* Subtle border line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      {/* Background soft glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-16 relative z-10">
        <div className="text-center mb-24 space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-black tracking-[0.4em] uppercase text-sm"
          >
            Explore Flavors
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl lg:text-6xl font-bold font-display leading-[1.1]"
          >
            Popular Categories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            Discover a curated world of flavors. Explore our diverse range of
            culinary delights crafted for you.
          </motion.p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 max-w-5xl mx-auto mb-24">
          {categories.map((cat, i) => {
            const IconComponent = cat.icon;
            const isActive = active === cat.name;

            return (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.05,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActive(cat.name)}
                className={cn(
                  'group relative px-8 py-4 rounded-full flex items-center gap-4 transition-all duration-500 border shadow-sm font-semibold select-none',
                  isActive 
                    ? 'text-white border-transparent' 
                    : 'bg-white/60 hover:bg-white text-gray-700 hover:text-gray-900 border-gray-100 hover:shadow-md'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-category-bg"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-full -z-10 shadow-[0_15px_30px_-5px_rgba(255,126,95,0.4)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500',
                    isActive
                      ? 'bg-white/20 text-white scale-110 rotate-6'
                      : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white'
                  )}
                >
                  <IconComponent size={20} />
                </div>
                
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="font-bold text-base tracking-tight mb-0.5">
                    {cat.name}
                  </span>
                  <span
                    className={cn(
                      'text-[10px] font-bold uppercase tracking-wider transition-colors duration-500',
                      isActive ? 'text-white/80' : 'text-gray-400'
                    )}
                  >
                    {cat.count} Items
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Showcase of Selected Category */}
        <div className="mt-12">
          <motion.div
            key={active}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.12
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12"
          >
            {categoryData[active].map((dish) => (
              <motion.div
                key={dish.name}
                variants={{
                  hidden: { y: 30, opacity: 0 },
                  visible: { 
                    y: 0, 
                    opacity: 1,
                    transition: {
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1]
                    }
                  }
                }}
                whileHover={{ y: -12 }}
                className="group bg-white rounded-[2.5rem] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_35px_70px_rgba(255,126,95,0.12)] border border-gray-100/50 transition-all duration-700 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Dish Image Container */}
                  <div className="relative aspect-[4/3] rounded-[1.75rem] overflow-hidden shadow-sm">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                    />
                    
                    {/* Hover overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    {/* Floating Tag */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md text-gray-800 font-black uppercase tracking-widest text-[9px] rounded-full shadow-md">
                        {dish.tag}
                      </span>
                    </div>

                    {/* Floating Rating */}
                    <div className="absolute bottom-4 right-4 z-10">
                      <div className="flex items-center gap-1 px-3 py-1 bg-white/95 backdrop-blur-md text-gray-800 font-black rounded-full shadow-md text-xs">
                        <span className="text-yellow-400">★</span>
                        <span>{dish.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 px-2">
                    <h4 className="text-2xl font-bold font-display group-hover:text-primary transition-colors duration-500 line-clamp-1">
                      {dish.name}
                    </h4>
                    <p className="text-sm text-gray-400 font-medium line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Pricing & Add to Cart */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100 px-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Price</span>
                    <span className="text-2xl font-black text-gradient tracking-tight leading-none">${dish.price}</span>
                  </div>
                  
                  <button className="group/btn relative overflow-hidden h-12 px-6 bg-gray-950 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-primary hover:shadow-lg hover:shadow-primary/30 transition-all duration-500 select-none">
                    <span className="text-xs font-black uppercase tracking-wider">Order Now</span>
                    <span className="w-5 h-5 bg-white/10 rounded-lg flex items-center justify-center text-sm font-bold group-hover/btn:bg-white/20 transition-colors">
                      +
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
