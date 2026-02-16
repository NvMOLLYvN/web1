import React from 'react';
import { motion } from 'framer-motion';
import { Home, UtensilsCrossed, ShoppingCart, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/', testId: 'nav-home' },
    { icon: UtensilsCrossed, label: 'Menu', path: '/menu', testId: 'nav-menu' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', testId: 'nav-cart' },
    { icon: User, label: 'Contact', path: '/contact', testId: 'nav-contact' },
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed bottom-6 left-4 right-4 h-16 glass-nav rounded-full flex items-center justify-around z-50 shadow-2xl px-4"
      data-testid="bottom-nav"
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <motion.button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center gap-1 ${
              isActive ? 'text-[#F59E0B]' : 'text-white/40 hover:text-white/80'
            } transition-colors duration-300`}
            whileTap={{ scale: 0.9 }}
            data-testid={item.testId}
          >
            <motion.div
              animate={{ scale: isActive ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Icon size={24} />
            </motion.div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </motion.button>
        );
      })}
    </motion.nav>
  );
};

export default BottomNav;
