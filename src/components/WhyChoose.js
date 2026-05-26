'use client';
import { motion } from 'framer-motion';
import {
  HiOutlineShieldCheck,
  HiOutlineCurrencyRupee,
  HiOutlineSparkles,
  HiOutlineBolt,
  HiOutlineLockClosed,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';

const features = [
  {
    icon: HiOutlineShieldCheck,
    title: 'Verified Listings',
    description: 'Every property is physically verified by our team. No fake photos, no hidden charges — guaranteed.',
  },
  {
    icon: HiOutlineCurrencyRupee,
    title: 'Affordable Pricing',
    description: 'Budget-friendly options starting from ₹2,000/mo. Transparent pricing with no brokerage fees.',
  },
  {
    icon: HiOutlineSparkles,
    title: 'AI Recommendations',
    description: 'Smart algorithms match you with the perfect stay based on your preferences and lifestyle.',
  },
  {
    icon: HiOutlineBolt,
    title: 'Instant Booking',
    description: 'Book your room in seconds. No waiting, no paperwork — just quick digital confirmation.',
  },
  {
    icon: HiOutlineLockClosed,
    title: 'Secure Payments',
    description: 'End-to-end encrypted transactions. Pay securely via UPI, cards, or net banking.',
  },
  {
    icon: HiOutlineAcademicCap,
    title: 'Student Friendly',
    description: 'Designed for students. Proximity filters for colleges, budget options, and community features.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChoose() {
  return (
    <section id="about" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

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
            Why Choose <span className="gradient-text">StayNest</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            We make finding your perfect stay simple, safe, and smart
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              className="glass-card p-6 sm:p-8 group cursor-pointer glow-hover transition-all duration-300"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center mb-5 shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-shadow"
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg font-bold mb-2 text-gray-800 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
