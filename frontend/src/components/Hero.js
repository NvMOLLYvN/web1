import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full overflow-hidden noise-bg" data-testid="hero-section">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1756155431432-d07b6b3f1ac0?w=1920&q=80')`
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 md:px-12 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-[#F59E0B] mx-auto mb-4" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-semibold tracking-tight leading-none mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="hero-title"
        >
          Mimosa
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-[#A1A1AA] mb-4 max-w-2xl font-light"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          Experience the essence of Mediterranean cuisine in the heart of Gdansk
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm md:text-base text-[#52525B] mb-12 tracking-widest uppercase"
        >
          Sophisticated Dining • Premium Experience
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <motion.button
            onClick={() => navigate('/booking')}
            className="gradient-gold text-black font-semibold rounded-full px-8 py-4 flex items-center gap-2 justify-center transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 30px rgba(245, 158, 11, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            data-testid="book-table-btn"
          >
            <Calendar size={20} />
            Book a Table
          </motion.button>

          <motion.button
            onClick={() => navigate('/menu')}
            className="bg-transparent border-2 border-white/20 text-white rounded-full px-8 py-4 flex items-center gap-2 justify-center hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="view-menu-btn"
          >
            View Menu
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Floating Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-24 left-1/2 transform -translate-x-1/2 text-center"
        >
          <p className="text-xs tracking-widest uppercase text-[#52525B]">
            Open Daily • 11:00 - 23:00
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute top-20 right-10 w-64 h-64 bg-[#F59E0B] rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2, delay: 0.7 }}
        className="absolute bottom-20 left-10 w-48 h-48 bg-[#FBBF24] rounded-full blur-3xl"
      />
    </section>
  );
};

export default Hero;
