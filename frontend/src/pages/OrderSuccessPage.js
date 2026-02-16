import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    navigate('/menu');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28 flex items-center justify-center px-6" data-testid="order-success-page">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full glass-card rounded-3xl p-8 md:p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-6"
        >
          <CheckCircle size={80} className="mx-auto text-[#10B981]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-semibold mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
          data-testid="success-title"
        >
          Order Successful!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-[#A1A1AA] mb-8 text-lg"
        >
          Thank you for your order at Mimosa
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/10"
        >
          <div className="mb-4 pb-4 border-b border-white/10">
            <p className="text-xs tracking-widest uppercase text-[#52525B] mb-2">Order Number</p>
            <p className="text-2xl font-bold text-[#F59E0B]" data-testid="order-number">{order.order_number}</p>
          </div>

          <div className="text-left space-y-3 mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-[#A1A1AA]">Qty: {item.quantity} × ${item.price}</p>
                </div>
                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total</span>
              <span className="text-[#F59E0B]" data-testid="order-total">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-[#A1A1AA] mb-8"
        >
          We're preparing your order now. Estimated delivery time: <span className="text-white font-semibold">45-60 minutes</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={() => navigate('/')}
            className="gradient-gold text-black font-semibold rounded-full px-8 py-3 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="go-home-btn"
          >
            <Home size={20} />
            Back to Home
          </motion.button>

          <motion.button
            onClick={() => navigate('/menu')}
            className="bg-transparent border-2 border-white/20 text-white rounded-full px-8 py-3 flex items-center justify-center gap-2 hover:bg-white/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="order-again-btn"
          >
            <ShoppingBag size={20} />
            Order Again
          </motion.button>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  );
};

export default OrderSuccessPage;
