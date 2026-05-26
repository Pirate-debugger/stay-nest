'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineEnvelope,
  HiOutlinePaperAirplane,
} from 'react-icons/hi2';
import { FiTwitter, FiInstagram, FiLinkedin, FiFacebook } from 'react-icons/fi';

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Blog'],
  Support: ['Help Center', 'Safety', 'Cancellation', 'FAQ'],
  Hosting: ['List Property', 'Resources', 'Community', 'Guidelines'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Sitemap', 'Cookies'],
};

const socialLinks = [
  { icon: FiTwitter, label: 'Twitter', href: '#' },
  { icon: FiInstagram, label: 'Instagram', href: '#' },
  { icon: FiLinkedin, label: 'LinkedIn', href: '#' },
  { icon: FiFacebook, label: 'Facebook', href: '#' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer id="contact" className="relative pt-20 pb-8 overflow-hidden">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Top section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand + Newsletter */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <a href="#home" className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <span className="text-xl font-bold gradient-text">StayNest</span>
              </a>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
                India&apos;s smartest room discovery platform. Find verified PGs, hostels, and rentals near colleges and workplaces.
              </p>

              {/* Newsletter */}
              <form onSubmit={handleSubscribe} className="relative">
                <div className="flex items-center gap-2 p-1.5 rounded-xl glass-card">
                  <div className="flex items-center gap-2 flex-1 px-3">
                    <HiOutlineEnvelope className="w-4 h-4 text-gray-400 shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full bg-transparent text-sm outline-none placeholder-gray-400 py-2"
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="shrink-0 flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white text-sm font-medium"
                  >
                    {subscribed ? '✓ Done' : 'Subscribe'}
                    {!subscribed && <HiOutlinePaperAirplane className="w-4 h-4" />}
                  </motion.button>
                </div>
              </form>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4.5 h-4.5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={itemVariants}>
                <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors relative group"
                      >
                        {link}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-purple-500 transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar */}
          <motion.div
            variants={itemVariants}
            className="pt-8 border-t border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} StayNest. All rights reserved.
            </p>
            <p className="text-sm text-gray-400">
              Made with 💜 for students & professionals
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
