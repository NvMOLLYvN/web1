import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home, UtensilsCrossed } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const BookingSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    navigate('/booking');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0F0F10] pb-28 flex items-center justify-center px-6" data-testid="booking-success-page">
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
          Reservation Confirmed!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-[#A1A1AA] mb-8 text-lg"
        >
          We look forward to serving you at Mimosa
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/10"
        >
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Confirmation</p>
              <p className="font-semibold text-[#F59E0B]" data-testid="confirmation-number">{booking.confirmation_number}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Name</p>
              <p className="font-semibold">{booking.name}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Date</p>
              <p className="font-semibold">{booking.date}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Time</p>
              <p className="font-semibold">{booking.time}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Guests</p>
              <p className="font-semibold">{booking.guests} {booking.guests === 1 ? 'Person' : 'People'}</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Email</p>
              <p className="font-semibold text-sm">{booking.email}</p>
            </div>
          </div>

          {booking.special_requests && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs tracking-widest uppercase text-[#52525B] mb-1">Special Requests</p>
              <p className="text-sm text-[#A1A1AA]">{booking.special_requests}</p>
            </div>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-[#A1A1AA] mb-8"
        >
          A confirmation email has been sent to <span className="text-white font-semibold">{booking.email}</span>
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
            data-testid="browse-menu-btn"
          >
            <UtensilsCrossed size={20} />
            Browse Menu
          </motion.button>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  );
};

export default BookingSuccessPage;
