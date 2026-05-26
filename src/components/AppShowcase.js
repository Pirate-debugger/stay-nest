'use client';
import { motion } from 'framer-motion';
import {
  HiOutlineBolt,
  HiOutlineChatBubbleLeftRight,
  HiOutlineSparkles,
  HiOutlineMagnifyingGlass,
  HiOutlineHome,
  HiOutlineHeart,
  HiOutlineUser,
  HiOutlineMapPin,
  HiOutlineStar,
} from 'react-icons/hi2';

const features = [
  {
    icon: HiOutlineBolt,
    title: 'Instant Booking',
    description: 'Book your room in seconds with one-tap confirmation.',
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: 'Smart Chat Support',
    description: 'Chat directly with property owners and our support team.',
  },
  {
    icon: HiOutlineSparkles,
    title: 'AI Recommendations',
    description: 'Get personalized suggestions based on your preferences.',
  },
  {
    icon: HiOutlineMagnifyingGlass,
    title: 'Easy Browsing',
    description: 'Browse properties with advanced filters and map view.',
  },
];

export default function AppShowcase() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background orb */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="gradient-text">StayNest</span> on the Go
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-lg">
              Download our app for the ultimate room discovery experience — anytime, anywhere.
            </p>

            <div className="space-y-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-shadow">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* App Store Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-3 mt-10"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium text-sm"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                </svg>
                App Store
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium text-sm"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12ZM20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81ZM6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" />
                </svg>
                Google Play
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl scale-150 pointer-events-none" />

              {/* Phone Frame */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[280px] sm:w-[300px] h-[580px] sm:h-[620px] rounded-[3rem] border-4 border-gray-800 dark:border-gray-200 bg-gray-900 dark:bg-slate-800 shadow-2xl overflow-hidden"
              >
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-gray-800 dark:bg-gray-200 rounded-b-2xl z-20" />

                {/* Screen Content */}
                <div className="relative h-full bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 overflow-hidden pt-10 px-4">
                  {/* Status bar */}
                  <div className="flex items-center justify-between text-white/70 text-xs mb-4 px-1">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 border border-white/50 rounded-sm">
                        <div className="w-2.5 h-full bg-green-400 rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* App header */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-white/70 text-xs">Welcome back 👋</p>
                      <p className="text-white font-bold text-sm">Find Your Stay</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center">
                      <HiOutlineUser className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Search bar */}
                  <div className="flex items-center gap-2 bg-white/10 rounded-2xl px-3 py-2.5 mb-5 backdrop-blur">
                    <HiOutlineMagnifyingGlass className="w-4 h-4 text-white/60" />
                    <span className="text-white/40 text-xs">Search location, PG, hostel...</span>
                  </div>

                  {/* Mini cards */}
                  {[
                    { name: 'Sunrise Living', price: '₹5,500', rating: '4.8', color: 'from-purple-500/30 to-indigo-500/30' },
                    { name: 'Urban Nest', price: '₹7,200', rating: '4.6', color: 'from-blue-500/30 to-cyan-500/30' },
                    { name: 'Comfort Stay', price: '₹8,500', rating: '4.9', color: 'from-indigo-500/30 to-purple-500/30' },
                  ].map((card, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.15 }}
                      className={`bg-gradient-to-r ${card.color} backdrop-blur-md rounded-2xl p-3 mb-3 border border-white/10`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white text-xs font-semibold">{card.name}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <HiOutlineMapPin className="w-3 h-3 text-white/60" />
                            <span className="text-white/60 text-[10px]">Bangalore</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white text-xs font-bold">{card.price}</p>
                          <div className="flex items-center gap-0.5">
                            <HiOutlineStar className="w-3 h-3 text-yellow-400" />
                            <span className="text-white/80 text-[10px]">{card.rating}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Bottom nav */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-around bg-white/10 backdrop-blur-md rounded-2xl py-3 border border-white/10">
                    {[HiOutlineHome, HiOutlineMagnifyingGlass, HiOutlineHeart, HiOutlineUser].map((Icon, i) => (
                      <div key={i} className={`p-2 rounded-xl ${i === 0 ? 'bg-purple-500/30' : ''}`}>
                        <Icon className={`w-5 h-5 ${i === 0 ? 'text-purple-300' : 'text-white/50'}`} />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
