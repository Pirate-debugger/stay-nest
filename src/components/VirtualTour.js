'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlinePlayCircle,
  HiOutlineEye,
  HiOutlineVideoCamera,
  HiOutlinePhoto,
} from 'react-icons/hi2';

const rooms = [
  {
    name: 'Deluxe Single Room',
    type: 'AC Room',
    price: '₹6,500/mo',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop',
  },
  {
    name: 'Premium Double Sharing',
    type: 'Furnished',
    price: '₹4,200/mo',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ez632b68e?w=800&h=500&fit=crop',
  },
  {
    name: 'Executive Studio',
    type: 'Co-Living',
    price: '₹9,800/mo',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
  },
  {
    name: 'Standard Triple Room',
    type: 'Non-AC',
    price: '₹3,100/mo',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop',
  },
];

const stats = [
  { icon: HiOutlineEye, label: '500+ Virtual Tours', value: '500+' },
  { icon: HiOutlineVideoCamera, label: '360° Views', value: '360°' },
  { icon: HiOutlinePhoto, label: 'HD Quality', value: 'HD' },
];

export default function VirtualTour() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % rooms.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + rooms.length) % rooms.length);

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Virtual Room Tours</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Experience spaces before you visit — immersive 360° previews
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-gray-900 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={rooms[currentIndex].image}
                  alt={rooms[currentIndex].name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

              {/* 360° Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                360° Tour
              </div>

              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80 group-hover:opacity-100 transition-opacity"
              >
                <HiOutlinePlayCircle className="w-16 h-16 sm:w-20 sm:h-20 text-white drop-shadow-lg" />
              </motion.button>

              {/* Navigation Arrows */}
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition"
              >
                <HiOutlineChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition"
              >
                <HiOutlineChevronRight className="w-5 h-5" />
              </motion.button>

              {/* Room Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-card p-4 !bg-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{rooms[currentIndex].name}</h3>
                      <p className="text-white/70 text-sm">{rooms[currentIndex].type}</p>
                    </div>
                    <span className="text-xl font-bold text-white">{rooms[currentIndex].price}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {/* Thumbnails */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {rooms.map((room, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative rounded-xl overflow-hidden aspect-video lg:aspect-auto lg:h-28 transition-all duration-300 ${
                    currentIndex === i
                      ? 'ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-slate-900'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute bottom-2 left-2 text-white text-xs font-medium">
                    {room.name}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mt-8"
        >
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-4 sm:p-5 text-center">
              <stat.icon className="w-6 h-6 mx-auto mb-2 text-purple-500" />
              <div className="text-lg sm:text-xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
