'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import {
  HiOutlineMapPin,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowRight,
  HiOutlineStar,
} from 'react-icons/hi2';

const floatingCards = [
  { price: '₹5,500/mo', location: 'Koramangala', rating: 4.8, position: 'top-32 -left-4 lg:left-12', delay: 0 },
  { price: '₹3,200/mo', location: 'Hinjewadi', rating: 4.6, position: 'top-48 -right-4 lg:right-8', delay: 2 },
  { price: '₹7,000/mo', location: 'Andheri', rating: 4.9, position: 'bottom-32 left-4 lg:left-24', delay: 1 },
];

export default function Hero() {
  const router = useRouter();
  const { user, setAuthModalOpen, setAuthModalMode } = useAuth() || {};
  const [location, setLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [roomType, setRoomType] = useState('');

  const handleExploreRooms = () => {
    const el = document.getElementById('explore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/properties');
    }
  };

  const handleListProperty = () => {
    if (user) {
      router.push('/list-property');
    } else {
      if (setAuthModalMode) setAuthModalMode('signup');
      if (setAuthModalOpen) setAuthModalOpen(true);
    }
  };

  const handleSearch = () => {
    let maxBudget = 15000;
    if (budgetRange === '₹3,000 - ₹5,000') maxBudget = 5000;
    else if (budgetRange === '₹5,000 - ₹8,000') maxBudget = 8000;
    else if (budgetRange === '₹8,000 - ₹12,000') maxBudget = 12000;
    else if (budgetRange === '₹12,000+') maxBudget = 15000;

    router.push(`/properties?location=${location}&budget=${maxBudget}&roomType=${roomType}`);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-float" />
      </div>

      {/* Floating Property Cards (hidden on mobile) */}
      <div className="hidden lg:block">
        {floatingCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + i * 0.3, duration: 0.6 }}
            className={`absolute ${card.position} z-10`}
          >
            <div className={`glass-card p-4 glow ${i === 0 ? 'animate-float' : i === 1 ? 'animate-float-delayed' : 'animate-float-slow'}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg font-bold gradient-text">{card.price}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                <HiOutlineMapPin className="w-3.5 h-3.5" />
                {card.location}
              </div>
              <div className="flex items-center gap-1 mt-1">
                <HiOutlineStar className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-medium">{card.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-purple-600 dark:text-purple-400 mb-6"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Trusted by 50,000+ students & professionals
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
        >
          Find Your Perfect{' '}
          <br className="hidden sm:block" />
          Stay with <span className="gradient-text">StayNest</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Verified PGs, hostels & rentals near colleges and workplaces.
          <br className="hidden sm:block" />
          Smart AI-powered room discovery for students and professionals.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="glass-card p-3 sm:p-4 max-w-3xl mx-auto mb-8 glow"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Location */}
            <div className="flex-1 flex items-center gap-2 bg-gray-50 dark:bg-slate-800/50 rounded-xl px-4 py-3">
              <HiOutlineMapPin className="w-5 h-5 text-purple-500 shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where are you looking?"
                className="w-full bg-transparent text-sm outline-none placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-gray-200"
              />
            </div>

            {/* Budget */}
            <div className="sm:w-44">
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-800/50 rounded-xl px-4 py-3 text-sm outline-none text-gray-600 dark:text-gray-300 cursor-pointer appearance-none"
              >
                <option value="">Budget</option>
                <option>₹3,000 - ₹5,000</option>
                <option>₹5,000 - ₹8,000</option>
                <option>₹8,000 - ₹12,000</option>
                <option>₹12,000+</option>
              </select>
            </div>

            {/* Room Type */}
            <div className="sm:w-40">
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-800/50 rounded-xl px-4 py-3 text-sm outline-none text-gray-600 dark:text-gray-300 cursor-pointer appearance-none"
              >
                <option value="">Room Type</option>
                <option>Single</option>
                <option>Double</option>
                <option>Triple</option>
                <option>Dormitory</option>
              </select>
            </div>

            {/* Search Button */}
            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow"
            >
              <HiOutlineMagnifyingGlass className="w-5 h-5" />
              <span>Search</span>
            </motion.button>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={handleExploreRooms}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 text-white font-semibold shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow"
          >
            Explore Rooms
            <HiOutlineArrowRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            onClick={handleListProperty}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass-card font-semibold text-gray-700 dark:text-gray-200 hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors"
          >
            List Property
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex items-center justify-center gap-8 sm:gap-12 mt-12"
        >
          {[
            { label: 'Properties', value: '10K+' },
            { label: 'Happy Users', value: '50K+' },
            { label: 'Cities', value: '25+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
