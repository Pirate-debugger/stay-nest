'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '@/data/properties';
import {
  HiOutlineStar,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi2';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Show 3 cards on desktop, cycling through
  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(testimonials[(activeIndex + i) % testimonials.length]);
    }
    return result;
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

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
            What Our <span className="gradient-text">Users Say</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Join thousands of happy students and professionals
          </p>
        </motion.div>

        {/* Desktop: 3-card grid */}
        <div className="hidden md:block relative">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={goPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="shrink-0 w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <HiOutlineChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex-1 grid grid-cols-3 gap-6">
              {getVisibleTestimonials().map((testimonial, i) => (
                <motion.div
                  key={`${testimonial.id}-${activeIndex}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card p-6 glow-hover transition-all duration-300"
                >
                  {/* Avatar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/20">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-gray-100">{testimonial.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <HiOutlineStar
                        key={j}
                        className={`w-4 h-4 ${j < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 dark:text-gray-600'}`}
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={goNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="shrink-0 w-12 h-12 rounded-full glass-card flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <HiOutlineChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Mobile: Single card */}
        <div className="md:hidden relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-6 glow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100">{testimonials[activeIndex].name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{testimonials[activeIndex].role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <HiOutlineStar
                    key={j}
                    className={`w-4 h-4 ${j < testimonials[activeIndex].rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
                &ldquo;{testimonials[activeIndex].text}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Mobile nav buttons */}
          <div className="flex items-center justify-between mt-4">
            <motion.button
              onClick={goPrev}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center"
            >
              <HiOutlineChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={goNext}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center"
            >
              <HiOutlineChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => goTo(i)}
              whileHover={{ scale: 1.3 }}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'w-8 h-2.5 bg-gradient-to-r from-purple-600 to-blue-500'
                  : 'w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-purple-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
