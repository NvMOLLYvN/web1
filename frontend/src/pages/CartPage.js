import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';

const CartPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('mimosa_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        setCart([]);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('mimosa_cart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const removeItem = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
    toast.success('Item removed from cart');
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28" data-testid="cart-page">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="cart-title"
          >
            Your Cart
          </motion.h1>
          <p className="text-[#A1A1AA] mt-2 font-light">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <ShoppingBag size={80} className="mx-auto text-[#52525B] mb-6" />
            <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Your cart is empty
            </h2>
            <p className="text-[#A1A1AA] mb-8">Add some delicious items from our menu</p>
            <motion.button
              onClick={() => navigate('/menu')}
              className="gradient-gold text-black font-semibold rounded-full px-8 py-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="browse-menu-btn"
            >
              Browse Menu
            </motion.button>
          </motion.div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-8">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="glass-card rounded-2xl p-4 flex gap-4"
                    data-testid={`cart-item-${item.id}`}
                  >
                    {/* Image */}
                    <img
                      src={`${item.image}?w=200&q=80`}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-xl"
                    />

                    {/* Details */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#A1A1AA] mb-3">${item.price} each</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <motion.button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10"
                          whileTap={{ scale: 0.9 }}
                          data-testid={`decrease-qty-${item.id}`}
                        >
                          <Minus size={16} />
                        </motion.button>

                        <span className="font-semibold w-8 text-center" data-testid={`quantity-${item.id}`}>
                          {item.quantity}
                        </span>

                        <motion.button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10"
                          whileTap={{ scale: 0.9 }}
                          data-testid={`increase-qty-${item.id}`}
                        >
                          <Plus size={16} />
                        </motion.button>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <span className="text-xl font-bold text-[#F59E0B]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>

                      <motion.button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-400 p-2"
                        whileTap={{ scale: 0.9 }}
                        data-testid={`remove-item-${item.id}`}
                      >
                        <Trash2 size={20} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Total & Checkout */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-semibold">Total</span>
                <span className="text-3xl font-bold text-[#F59E0B]" data-testid="cart-total">
                  ${total.toFixed(2)}
                </span>
              </div>

              <motion.button
                onClick={handleCheckout}
                className="w-full gradient-gold text-black font-semibold rounded-full px-8 py-4 flex items-center justify-center gap-2"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 30px rgba(245, 158, 11, 0.5)'
                }}
                whileTap={{ scale: 0.98 }}
                data-testid="checkout-btn"
              >
                Proceed to Checkout
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default CartPage;
