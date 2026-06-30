'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  HiOutlineWifi,
  HiOutlineSparkles,
  HiOutlineMapPin,
  HiOutlineAdjustmentsHorizontal,
  HiOutlineAcademicCap,
  HiOutlineBolt,
  HiOutlineTruck,
  HiOutlineBookOpen,
  HiOutlineMagnifyingGlass,
} from 'react-icons/hi2';

const amenitiesList = [
  { name: 'WiFi', icon: HiOutlineWifi },
  { name: 'AC', icon: HiOutlineBolt },
  { name: 'Meals', icon: HiOutlineBookOpen },
  { name: 'Laundry', icon: HiOutlineTruck },
  { name: 'Gym', icon: HiOutlineSparkles },
  { name: 'Parking', icon: HiOutlineTruck },
  { name: 'Power Backup', icon: HiOutlineBolt },
  { name: 'Study Room', icon: HiOutlineAcademicCap },
];

const colleges = [
  'IIT Delhi', 'BITS Pilani', 'VIT Vellore', 'MIT Pune', 'Christ University',
  'IIT Bombay', 'NIT Trichy', 'IIIT Hyderabad',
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

export default function SearchFilters() {
  const router = useRouter();
  const [budget, setBudget] = useState(8000);
  const [gender, setGender] = useState('Co-ed');
  const [selectedAmenities, setSelectedAmenities] = useState(['WiFi', 'AC']);
  const [college, setCollege] = useState('');
  const [aiEnabled, setAiEnabled] = useState(true);

  const toggleAmenity = (name) => {
    setSelectedAmenities(prev =>
      prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]
    );
  };

  return (
    <section id="explore" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-purple-600 dark:text-purple-400 mb-4">
            <HiOutlineAdjustmentsHorizontal className="w-4 h-4" />
            Advanced Filters
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Smart Search</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Find your ideal accommodation with AI-powered filters
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card p-6 sm:p-8 glow"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Budget Slider */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                  Budget Range
                </label>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">₹2,000</span>
                  <span className="text-lg font-bold gradient-text">₹{budget.toLocaleString()}/mo</span>
                  <span className="text-xs text-gray-400">₹15,000</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="15000"
                  step="500"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </motion.div>

              {/* Gender Preference */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                  Gender Preference
                </label>
                <div className="flex gap-3">
                  {['Male', 'Female', 'Co-ed'].map((g) => (
                    <motion.button
                      key={g}
                      onClick={() => setGender(g)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                        gender === g
                          ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/25'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {g}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Amenities */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                  Amenities
                </label>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity.name);
                    return (
                      <motion.button
                        key={amenity.name}
                        onClick={() => toggleAmenity(amenity.name)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-md shadow-purple-500/20'
                            : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <amenity.icon className="w-4 h-4" />
                        {amenity.name}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Nearby Colleges */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                  <span className="flex items-center gap-2">
                    <HiOutlineAcademicCap className="w-4 h-4 text-purple-500" />
                    Near College / University
                  </span>
                </label>
                <select
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800/50 rounded-xl px-4 py-3 text-sm outline-none text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 cursor-pointer"
                >
                  <option value="">Select a college...</option>
                  {colleges.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* AI Toggle */}
              <motion.div variants={itemVariants} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-100 dark:border-purple-800/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                    <HiOutlineSparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">AI Recommendations</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Get smart property suggestions</div>
                  </div>
                </div>
                <motion.button
                  onClick={() => setAiEnabled(!aiEnabled)}
                  className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                    aiEnabled ? 'bg-gradient-to-r from-purple-600 to-blue-500' : 'bg-gray-300 dark:bg-slate-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={{ x: aiEnabled ? 28 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md ${aiEnabled ? 'shadow-purple-300' : ''}`}
                  />
                </motion.button>
              </motion.div>

              {/* Map Preview */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-200">
                  <span className="flex items-center gap-2">
                    <HiOutlineMapPin className="w-4 h-4 text-purple-500" />
                    Location Preview
                  </span>
                </label>
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-100 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 border border-gray-200 dark:border-slate-700">
                  {/* Simulated map */}
                  <div className="absolute inset-0 opacity-30">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-gray-300 dark:bg-slate-600 rounded"
                        style={{
                          left: `${10 + Math.random() * 80}%`,
                          top: `${10 + Math.random() * 80}%`,
                          width: `${30 + Math.random() * 100}px`,
                          height: '2px',
                          transform: `rotate(${Math.random() * 180}deg)`,
                        }}
                      />
                    ))}
                  </div>
                  {/* Location pins */}
                  {[
                    { top: '25%', left: '30%', label: 'PG' },
                    { top: '40%', left: '60%', label: 'Hostel' },
                    { top: '65%', left: '45%', label: 'Rental' },
                    { top: '35%', left: '75%', label: 'PG' },
                  ].map((pin, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.15, type: 'spring' }}
                      className="absolute flex flex-col items-center"
                      style={{ top: pin.top, left: pin.left }}
                    >
                      <div className="px-2 py-0.5 rounded-md bg-gradient-to-r from-purple-600 to-blue-500 text-white text-[10px] font-bold mb-1 shadow-lg">
                        {pin.label}
                      </div>
                      <div className="w-3 h-3 rounded-full bg-purple-600 border-2 border-white shadow-md" />
                      <div className="w-0.5 h-2 bg-purple-600" />
                    </motion.div>
                  ))}
                  {/* Center area */}
                  <div className="absolute inset-0 flex items-end justify-center pb-4">
                    <div className="glass-card px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300">
                      🗺️ Interactive map coming soon
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Search Button */}
              <motion.div variants={itemVariants}>
                <motion.button
                  onClick={() => {
                    const amenitiesParam = selectedAmenities.join(',');
                    router.push(`/properties?budget=${budget}&gender=${gender}&amenities=${amenitiesParam}&college=${college}`);
                  }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 text-white font-semibold text-base shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow"
                >
                  <HiOutlineMagnifyingGlass className="w-5 h-5" />
                  Search with Filters
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
