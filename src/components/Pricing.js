'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheck, HiOutlineSparkles } from 'react-icons/hi2';
import { useAuth } from '@/context/AuthContext';

const plans = [
  {
    name: 'Explorer',
    subtitle: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Browse all listings',
      'Basic search filters',
      'Email support',
      '5 saved properties',
      'Standard search results',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Premium',
    subtitle: 'Most Popular',
    monthlyPrice: 299,
    yearlyPrice: 239,
    features: [
      'Everything in Free',
      'AI-powered recommendations',
      'Virtual room tours',
      'Priority support (24/7)',
      'Unlimited saved properties',
      'Advanced filters & insights',
      'Early access to new listings',
    ],
    cta: 'Start Premium',
    popular: true,
  },
  {
    name: 'Property Owner',
    subtitle: 'For Hosts',
    monthlyPrice: 999,
    yearlyPrice: 799,
    features: [
      'List unlimited properties',
      'Verified owner badge',
      'Analytics dashboard',
      'Priority listing placement',
      'Tenant management tools',
      'Featured property slots',
    ],
    cta: 'List Properties',
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const { setAuthModalOpen, setAuthModalMode, setSelectedPlan } = useAuth() || {};

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-8">
            Choose the plan that works for you
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full glass-card">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isYearly
                  ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isYearly
                  ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Yearly
              <span className="ml-1.5 text-xs bg-green-500/20 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start"
        >
          {plans.map((plan, i) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xs font-bold shadow-lg shadow-purple-500/30">
                      <HiOutlineSparkles className="w-3.5 h-3.5" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div
                  className={`glass-card p-6 sm:p-8 h-full transition-all duration-300 ${
                    plan.popular
                      ? 'border-purple-500/50 dark:border-purple-400/30 glow shadow-xl'
                      : 'glow-hover'
                  }`}
                >
                  {/* Plan info */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{plan.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{plan.subtitle}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold gradient-text">
                        ₹{price}
                      </span>
                      <span className="text-sm text-gray-400">/mo</span>
                    </div>
                    {isYearly && price > 0 && (
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                        Billed ₹{price * 12}/year — Save ₹{(plan.monthlyPrice - plan.yearlyPrice) * 12}
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                        <HiOutlineCheck className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    onClick={() => {
                      if (setSelectedPlan) setSelectedPlan(plan.name);
                      if (setAuthModalMode) setAuthModalMode('signup');
                      if (setAuthModalOpen) setAuthModalOpen(true);
                      // TODO: integrate payment provider (Razorpay/Stripe) here
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
                        : 'glass-card text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
