'use client';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi2';

export default function CTABanner() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600" />

          {/* Animated shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl animate-float" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float-delayed" />
            <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-cyan-400/10 rounded-full blur-2xl animate-float-slow" />
            {/* Dots pattern */}
            {[
              { t: 12, l: 8, d: 0 }, { t: 28, l: 45, d: 0.5 }, { t: 65, l: 22, d: 1 },
              { t: 42, l: 78, d: 1.5 }, { t: 85, l: 55, d: 2 }, { t: 18, l: 90, d: 0.3 },
              { t: 55, l: 35, d: 0.8 }, { t: 72, l: 62, d: 1.2 }, { t: 35, l: 15, d: 1.8 },
              { t: 90, l: 40, d: 2.5 }, { t: 8, l: 70, d: 0.6 }, { t: 48, l: 88, d: 1.1 },
              { t: 78, l: 25, d: 2.2 }, { t: 22, l: 52, d: 0.9 }, { t: 60, l: 75, d: 1.6 },
              { t: 38, l: 30, d: 2.8 }, { t: 82, l: 18, d: 0.4 }, { t: 15, l: 65, d: 1.4 },
              { t: 52, l: 48, d: 2.1 }, { t: 95, l: 82, d: 0.7 },
            ].map((dot, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/20 rounded-full"
                style={{ top: `${dot.t}%`, left: `${dot.l}%`, animationDelay: `${dot.d}s` }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 py-16 sm:py-20 px-6 sm:px-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              Ready to Find Your Perfect Stay?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg text-white/80 max-w-2xl mx-auto mb-10"
            >
              Join 50,000+ students and professionals who found their ideal accommodation through StayNest
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-gray-900 font-semibold shadow-xl hover:shadow-2xl transition-shadow"
              >
                Explore Rooms
                <HiOutlineArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                List Your Property
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
