import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookingPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    special_requests: ''
  });

  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/bookings`, formData);
      
      toast.success('Booking confirmed!');
      navigate('/booking-success', { state: { booking: response.data } });
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28" data-testid="booking-page">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-nav border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-white/5 rounded-full"
            whileTap={{ scale: 0.9 }}
            data-testid="back-btn"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-semibold tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
              data-testid="booking-title"
            >
              Reserve a Table
            </motion.h1>
            <p className="text-[#A1A1AA] mt-2 font-light">Secure your spot in 2 minutes</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Your Information
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                  placeholder="John Doe"
                  required
                  data-testid="booking-name-input"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                    placeholder="john@example.com"
                    required
                    data-testid="booking-email-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                    placeholder="+48 123 456 789"
                    required
                    data-testid="booking-phone-input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Details */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Reservation Details
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                    <Calendar size={16} />
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    min={today}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                    required
                    data-testid="booking-date-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                    <Users size={16} />
                    Number of Guests *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => handleChange('guests', parseInt(e.target.value))}
                    className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                    required
                    data-testid="booking-guests-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-[#A1A1AA] flex items-center gap-2">
                  <Clock size={16} />
                  Time Slot *
                </label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                  {timeSlots.map((time) => (
                    <motion.button
                      key={time}
                      type="button"
                      onClick={() => handleChange('time', time)}
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                        formData.time === time
                          ? 'gradient-gold text-black'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      }`}
                      whileTap={{ scale: 0.95 }}
                      data-testid={`time-slot-${time}`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-[#A1A1AA]">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={formData.special_requests}
                  onChange={(e) => handleChange('special_requests', e.target.value)}
                  className="w-full bg-[#18181B] border border-zinc-800 rounded-lg px-4 py-3 focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 transition-all resize-none"
                  rows="3"
                  placeholder="Dietary restrictions, allergies, special occasions..."
                  data-testid="booking-special-requests-input"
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
            data-testid="confirm-booking-btn"
          >
            {loading ? 'Processing...' : 'Confirm Reservation'}
          </motion.button>
        </form>
      </div>

      <BottomNav />
    </div>
  );
};

export default BookingPage;
