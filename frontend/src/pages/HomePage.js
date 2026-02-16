import React from 'react';
import Hero from '../components/Hero';
import BottomNav from '../components/BottomNav';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0F0F10]">
      <Hero />
      <BottomNav />
    </div>
  );
};

export default HomePage;
