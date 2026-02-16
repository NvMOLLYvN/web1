import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('mimosa_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    delivery_address: ''
  });

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.customer_name || !formData.customer_email || !formData.customer_phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        delivery_address: formData.delivery_address,
        total: total
      };

      const response = await axios.post(`${API}/orders`, orderData);
      
      localStorage.removeItem('mimosa_cart');
      toast.success('Order placed successfully!');
      navigate('/order-success', { state: { order: response.data } });
    } catch (error) {
      console.error('Order error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28" data-testid="checkout-page">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/cart')}
            className="p-2 hover:bg-white/5 rounded-full"
            whileTap={{ scale: 0.9 }}
            data-testid="back-to-cart-btn"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-semibold tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="checkout-title"
            >
              Checkout
            </motion.h1>
            <p className="text-[#A1A1AA] mt-2 font-light">Complete your order</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Your Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                      <User size={16} />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.customer_name}
                      onChange={(e) => handleChange('customer_name', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                      placeholder="John Doe"
                      required
                      data-testid="checkout-name-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                      <Mail size={16} />
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.customer_email}
                      onChange={(e) => handleChange('customer_email', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                      placeholder="john@example.com"
                      required
                      data-testid="checkout-email-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                      <Phone size={16} />
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={formData.customer_phone}
                      onChange={(e) => handleChange('customer_phone', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                      placeholder="+48 123 456 789"
                      required
                      data-testid="checkout-phone-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                      <MapPin size={16} />
                      Delivery Address (Optional)
                    </label>
                    <textarea
                      value={formData.delivery_address}
                      onChange={(e) => handleChange('delivery_address', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all resize-none"
                      rows="3"
                      placeholder="Street, City, Postal Code"
                      data-testid="checkout-address-input"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full gradient-gold text-black font-semibold rounded-full px-8 py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ 
                  scale: loading ? 1 : 1.02,
                  boxShadow: loading ? 'none' : '0 0 30px rgba(245, 158, 11, 0.5)'
                }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                data-testid="place-order-btn"
              >
                {loading ? 'Processing...' : 'Place Order'}
                <ArrowRight size={20} />
              </motion.button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 sticky top-28">
              <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Order Summary
              </h3>

              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-[#A1A1AA]">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[#A1A1AA]">Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#A1A1AA]">Delivery</span>
                  <span className="text-[#10B981]">Free</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total</span>
                  <span className="text-[#F59E0B]" data-testid="checkout-total">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default CheckoutPage;
