import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Flame, DollarSign } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { MENU_ITEMS } from '../data/menuData';
import { toast } from 'sonner';

const MenuPage = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Breakfast', 'Appetizer', 'Main Course', 'Dessert', 'Drinks'];

  const filteredItems = selectedCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    let updatedCart;
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      updatedCart = cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      updatedCart = [...cart, { ...item, quantity: 1 }];
    }
    
    setCart(updatedCart);
    localStorage.setItem('mimosa_cart', JSON.stringify(updatedCart));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28" data-testid="menu-page">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="menu-title"
          >
            Our Menu
          </motion.h1>
          <p className="text-[#A1A1AA] mt-2 font-light">Crafted with passion, served with love</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'gradient-gold text-black'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
              }`}
              whileTap={{ scale: 0.95 }}
              data-testid={`category-${category.toLowerCase().replace(' ', '-')}`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`glass-card rounded-2xl overflow-hidden group hover:bg-white/10 transition-all duration-300 ${
                  item.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                data-testid={`menu-item-${item.id}`}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={`${item.image}?w=800&q=80`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Calories Badge */}
                  <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full flex items-center gap-1">
                    <Flame size={14} className="text-[#F59E0B]" />
                    <span className="text-xs font-medium">{item.calories} cal</span>
                  </div>

                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-4 left-4 gradient-gold px-3 py-1 rounded-full">
                      <span className="text-xs font-semibold text-black">Chef's Special</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {item.name}
                    </h3>
                    <span className="text-xl font-bold text-[#F59E0B]">
                      ${item.price}
                    </span>
                  </div>

                  <p className="text-sm text-[#A1A1AA] font-light leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest uppercase text-[#52525B]">
                      {item.category}
                    </span>

                    <motion.button
                      onClick={() => addToCart(item)}
                      className="gradient-gold text-black font-semibold rounded-full px-6 py-2 flex items-center gap-2 text-sm"
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)'
                      }}
                      whileTap={{ scale: 0.95 }}
                      data-testid={`add-to-cart-${item.id}`}
                    >
                      <Plus size={16} />
                      Add
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default MenuPage;
