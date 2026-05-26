'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { properties } from '@/data/properties';
import {
  HiOutlineMapPin,
  HiOutlineStar,
  HiOutlineHeart,
  HiHeart,
  HiOutlineCheckBadge,
  HiOutlineArrowRight,
} from 'react-icons/hi2';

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

export default function FeaturedProperties() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const featured = properties.filter(p => p.featured);

  return (
    <section id="properties" className="relative py-20 sm:py-28">
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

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
            <span className="gradient-text">Featured Properties</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Handpicked accommodations verified by our team
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {featured.map((property) => (
            <motion.div
              key={property.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card overflow-hidden group cursor-pointer glow-hover transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-52 sm:h-56 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Verified Badge */}
                {property.verified && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                    <HiOutlineCheckBadge className="w-3.5 h-3.5" />
                    Verified
                  </div>
                )}

                {/* Favorite Button */}
                <motion.button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(property.id); }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center"
                >
                  {favorites.includes(property.id) ? (
                    <HiHeart className="w-5 h-5 text-red-500" />
                  ) : (
                    <HiOutlineHeart className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  )}
                </motion.button>

                {/* Type Badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full glass-card text-xs font-semibold text-white backdrop-blur-md">
                  {property.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Price */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl font-bold gradient-text">₹{property.price.toLocaleString()}<span className="text-sm font-normal text-gray-400">/mo</span></span>
                  <div className="flex items-center gap-1">
                    <HiOutlineStar className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold">{property.rating}</span>
                    <span className="text-xs text-gray-400">({property.reviews})</span>
                  </div>
                </div>

                {/* Name & Location */}
                <h3 className="text-base font-semibold mb-1 text-gray-800 dark:text-gray-100">{property.name}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <HiOutlineMapPin className="w-4 h-4 shrink-0" />
                  {property.location}
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {property.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-xs font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600/10 to-blue-500/10 dark:from-purple-600/20 dark:to-blue-500/20 text-purple-600 dark:text-purple-400 text-sm font-semibold hover:from-purple-600 hover:to-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                >
                  View Details
                  <HiOutlineArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass-card font-semibold text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
          >
            View All Properties
            <HiOutlineArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
