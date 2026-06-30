'use client';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { properties } from '@/data/properties';
import FavoriteButton from '@/components/FavoriteButton';
import {
  HiOutlineMapPin,
  HiOutlineStar,
  HiOutlineCheckBadge,
  HiOutlineAdjustmentsHorizontal,
  HiOutlineAcademicCap,
  HiOutlineWifi,
  HiOutlineBolt,
  HiOutlineSparkles,
  HiOutlineTruck,
  HiOutlineBookOpen,
  HiOutlineArrowRight,
  HiOutlineXMark,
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

const collegeCities = {
  'IIT Delhi': 'Delhi',
  'BITS Pilani': 'Pilani',
  'VIT Vellore': 'Vellore',
  'MIT Pune': 'Pune',
  'Christ University': 'Bangalore',
  'IIT Bombay': 'Mumbai',
  'NIT Trichy': 'Trichy',
  'IIIT Hyderabad': 'Hyderabad',
};

export default function PropertiesList() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State initialized from URL query params or defaults
  const [budget, setBudget] = useState(15000);
  const [gender, setGender] = useState('Co-ed');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [college, setCollege] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync state with URL params on mount
  useEffect(() => {
    const budgetParam = searchParams.get('budget');
    if (budgetParam) setBudget(Number(budgetParam));

    const genderParam = searchParams.get('gender');
    if (genderParam) setGender(genderParam);

    const amenitiesParam = searchParams.get('amenities');
    if (amenitiesParam) {
      setSelectedAmenities(amenitiesParam.split(',').filter(Boolean));
    }

    const collegeParam = searchParams.get('college');
    if (collegeParam) setCollege(collegeParam);

    const locationParam = searchParams.get('location');
    if (locationParam) setSearchQuery(locationParam);
  }, [searchParams]);

  // Update URL params when filters change
  const applyFilters = (newBudget, newGender, newAmenities, newCollege, newSearch) => {
    const params = new URLSearchParams();
    if (newBudget && newBudget < 15000) params.set('budget', newBudget.toString());
    if (newGender && newGender !== 'Co-ed') params.set('gender', newGender);
    if (newAmenities && newAmenities.length > 0) params.set('amenities', newAmenities.join(','));
    if (newCollege) params.set('college', newCollege);
    if (newSearch) params.set('location', newSearch);

    router.push(`/properties?${params.toString()}`, { scroll: false });
  };

  const handleBudgetChange = (e) => {
    const val = Number(e.target.value);
    setBudget(val);
    applyFilters(val, gender, selectedAmenities, college, searchQuery);
  };

  const handleGenderChange = (g) => {
    setGender(g);
    applyFilters(budget, g, selectedAmenities, college, searchQuery);
  };

  const toggleAmenity = (name) => {
    const updated = selectedAmenities.includes(name)
      ? selectedAmenities.filter((a) => a !== name)
      : [...selectedAmenities, name];
    setSelectedAmenities(updated);
    applyFilters(budget, gender, updated, college, searchQuery);
  };

  const handleCollegeChange = (e) => {
    const val = e.target.value;
    setCollege(val);
    applyFilters(budget, gender, selectedAmenities, val, searchQuery);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    applyFilters(budget, gender, selectedAmenities, college, val);
  };

  const clearAllFilters = () => {
    setBudget(15000);
    setGender('Co-ed');
    setSelectedAmenities([]);
    setCollege('');
    setSearchQuery('');
    router.push('/properties');
  };

  // Filtering Logic
  const filteredProperties = properties.filter((property) => {
    // 1. Budget Filter (price <= budget)
    if (property.price > budget) return false;

    // 2. Gender Filter (gender match or 'Co-ed' in preference/property)
    if (gender !== 'Co-ed') {
      if (property.gender !== 'Co-ed' && property.gender !== gender) {
        return false;
      }
    }

    // 3. Amenities Filter (all selected amenities must be present)
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every((amenity) =>
        property.amenities.includes(amenity)
      );
      if (!hasAllAmenities) return false;
    }

    // 4. College Filter (location includes college city or college name)
    if (college) {
      const city = collegeCities[college] || college;
      const matchesCity = property.location.toLowerCase().includes(city.toLowerCase());
      const matchesCollege = property.location.toLowerCase().includes(college.toLowerCase());
      if (!matchesCity && !matchesCollege) return false;
    }

    // 5. Search Query Filter (name or location match)
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      const matchesName = property.name.toLowerCase().includes(query);
      const matchesLocation = property.location.toLowerCase().includes(query);
      if (!matchesName && !matchesLocation) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16 transition-colors duration-300">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Explore <span className="gradient-text">Accommodations</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Showing {filteredProperties.length} verified rooms matching your criteria
          </p>
        </div>

        {/* Search & Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-6 glow sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <HiOutlineAdjustmentsHorizontal className="w-5 h-5 text-purple-500" />
                  Filters
                </h3>
                {(budget < 15000 || gender !== 'Co-ed' || selectedAmenities.length > 0 || college || searchQuery) && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
                  >
                    <HiOutlineXMark className="w-3.5 h-3.5" />
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Search input */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Search Location
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="e.g. Bangalore, Pune..."
                    className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-purple-500 transition-colors placeholder-gray-400 dark:placeholder-gray-500"
                  />
                </div>

                {/* Budget Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Max Budget
                    </label>
                    <span className="text-sm font-extrabold text-purple-600 dark:text-purple-400">
                      ₹{budget.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="15000"
                    step="500"
                    value={budget}
                    onChange={handleBudgetChange}
                    className="w-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>₹2,000</span>
                    <span>₹15,000+</span>
                  </div>
                </div>

                {/* Gender preference */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2.5">
                    Gender Preference
                  </label>
                  <div className="flex flex-col gap-2">
                    {['Co-ed', 'Male', 'Female'].map((g) => (
                      <button
                        key={g}
                        onClick={() => handleGenderChange(g)}
                        className={`w-full py-2 px-4 rounded-xl text-xs font-semibold text-left transition-all duration-200 ${
                          gender === g
                            ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-md'
                            : 'bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Near College */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Near College
                  </label>
                  <select
                    value={college}
                    onChange={handleCollegeChange}
                    className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none text-gray-600 dark:text-gray-300 cursor-pointer"
                  >
                    <option value="">Any college...</option>
                    {colleges.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Amenities
                  </label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {amenitiesList.map((amenity) => {
                      const isChecked = selectedAmenities.includes(amenity.name);
                      return (
                        <label
                          key={amenity.name}
                          className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleAmenity(amenity.name)}
                            className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <amenity.icon className="w-4 h-4 text-gray-400 shrink-0" />
                          <span>{amenity.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length === 0 ? (
              <div className="glass-card p-12 text-center glow">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiOutlineAdjustmentsHorizontal className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  No Properties Found
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto mb-6">
                  We couldn't find any accommodations matching your current filters. Try relaxing your budget or selecting fewer amenities.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 text-white text-sm font-semibold shadow-md"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProperties.map((property) => (
                  <div
                    key={property.id}
                    className="glass-card overflow-hidden group glow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden shrink-0">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                      {/* Verified Badge */}
                      {property.verified && (
                        <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/90 text-white text-[10px] font-bold backdrop-blur-sm">
                          <HiOutlineCheckBadge className="w-3.5 h-3.5" />
                          Verified
                        </div>
                      )}

                      {/* Favorite Button */}
                      <div className="absolute top-3 right-3">
                        <FavoriteButton propertyId={property.id} />
                      </div>

                      {/* Type Badge */}
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full glass-card text-[10px] font-bold text-white backdrop-blur-md">
                        {property.type}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      {/* Price & Rating */}
                      <div className="flex items-center justify-between mb-2 shrink-0">
                        <span className="text-lg font-extrabold gradient-text">
                          ₹{property.price.toLocaleString()}
                          <span className="text-xs font-normal text-gray-400">/mo</span>
                        </span>
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg">
                          <HiOutlineStar className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                          <span className="text-xs font-bold">{property.rating}</span>
                        </div>
                      </div>

                      {/* Name & Location */}
                      <h3 className="text-sm sm:text-base font-bold mb-1 text-gray-800 dark:text-gray-100 line-clamp-1">
                        {property.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-3 shrink-0">
                        <HiOutlineMapPin className="w-3.5 h-3.5 shrink-0 text-purple-500" />
                        <span className="line-clamp-1">{property.location}</span>
                      </div>

                      {/* Gender preference & Amenities */}
                      <div className="flex items-center gap-2 mb-3 shrink-0">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          property.gender === 'Male' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' :
                          property.gender === 'Female' ? 'bg-pink-500/10 text-pink-600 dark:text-pink-400' :
                          'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                        }`}>
                          {property.gender}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {property.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-[10px] font-semibold"
                          >
                            {amenity}
                          </span>
                        ))}
                        {property.amenities.length > 3 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-gray-500 text-[10px] font-semibold">
                            +{property.amenities.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* CTA */}
                      <div className="mt-auto pt-3">
                        <Link
                          href={`/properties/${property.id}`}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600/10 to-blue-500/10 dark:from-purple-600/20 dark:to-blue-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold hover:from-purple-600 hover:to-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5"
                        >
                          View Details
                          <HiOutlineArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
