'use client';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { HiOutlineHeart, HiHeart } from 'react-icons/hi2';

export default function FavoriteButton({ propertyId, className = "" }) {
  const { favorites, toggleFavorite } = useAuth() || { favorites: [], toggleFavorite: () => {} };
  const isFavorite = favorites.includes(Number(propertyId));

  return (
    <motion.button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(Number(propertyId));
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      className={`w-10 h-10 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-200 ${className}`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      {isFavorite ? (
        <HiHeart className="w-5.5 h-5.5 text-red-500 fill-red-500" />
      ) : (
        <HiOutlineHeart className="w-5.5 h-5.5 text-gray-600 dark:text-gray-300" />
      )}
    </motion.button>
  );
}
