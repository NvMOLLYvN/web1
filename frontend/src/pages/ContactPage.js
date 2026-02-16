import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { RESTAURANT_INFO } from '../data/menuData';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Contact error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28" data-testid="contact-page">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="contact-title"
          >
            Get in Touch
          </motion.h1>
          <p className="text-[#A1A1AA] mt-2 font-light">We'd love to hear from you</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Restaurant Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Location</p>
                    <p className="text-sm text-[#A1A1AA]">{RESTAURANT_INFO.address}</p>
                    <p className="text-sm text-[#A1A1AA]">{RESTAURANT_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-sm text-[#A1A1AA] hover:text-[#F59E0B] transition-colors">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-sm text-[#A1A1AA] hover:text-[#F59E0B] transition-colors">
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Opening Hours</p>
                    <p className="text-sm text-[#A1A1AA]">Mon-Fri: {RESTAURANT_INFO.hours.weekday}</p>
                    <p className="text-sm text-[#A1A1AA]">Sat-Sun: {RESTAURANT_INFO.hours.weekend}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1756155431432-d07b6b3f1ac0?w=800&q=80"
                alt="Restaurant Interior"
                className="w-full h-64 object-cover"
              />
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Send us a Message
              </h3>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Your Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                      placeholder="John Doe"
                      required
                      data-testid="contact-name-input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                      placeholder="john@example.com"
                      required
                      data-testid="contact-email-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Subject *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                    placeholder="Inquiry about..."
                    required
                    data-testid="contact-subject-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Message *</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all resize-none"
                    rows="6"
                    placeholder="Tell us how we can help you..."
                    required
                    data-testid="contact-message-input"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="w-full gradient-gold text-black font-semibold rounded-full px-8 py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ 
                    scale: loading ? 1 : 1.02,
                    boxShadow: loading ? 'none' : '0 0 30px rgba(245, 158, 11, 0.5)'
                  }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  data-testid="send-message-btn"
                >
                  {loading ? 'Sending...' : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default ContactPage;
