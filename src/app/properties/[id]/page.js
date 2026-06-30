import { notFound } from 'next/navigation';
import Link from 'next/link';
import { properties } from '@/data/properties';
import FavoriteButton from '@/components/FavoriteButton';
import {
  HiOutlineMapPin,
  HiOutlineStar,
  HiOutlineCheckBadge,
  HiOutlineChevronLeft,
  HiOutlineWifi,
  HiOutlineBolt,
  HiOutlineSparkles,
  HiOutlineTruck,
  HiOutlineBookOpen,
  HiOutlineAcademicCap,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from 'react-icons/hi2';

const amenityIcons = {
  'WiFi': HiOutlineWifi,
  'AC': HiOutlineBolt,
  'Meals': HiOutlineBookOpen,
  'Laundry': HiOutlineTruck,
  'Gym': HiOutlineSparkles,
  'Parking': HiOutlineTruck,
  'Power Backup': HiOutlineBolt,
  'Study Room': HiOutlineAcademicCap,
};

const descriptions = {
  1: 'A premium co-living space designed specifically for students and young professionals. Located in the heart of Koramangala, it offers a vibrant community, high-speed internet, and daily nutritious meals. Enjoy a hassle-free living experience with all-inclusive amenities.',
  2: 'Experience modern urban living at Urban Nest. Located in the IT hub of Hinjewadi, this co-living property features a fully equipped gym, high-speed WiFi, power backup, and regular community events. Perfect for tech professionals.',
  3: 'A secure and comfortable hostel for women in Andheri. Features spacious rooms, dedicated study areas, high-speed internet, laundry facilities, and round-the-clock security. Located close to public transport.',
  4: 'Affordable and convenient PG accommodation for men in Velachery. Offers comfortable double and triple sharing rooms, home-style meals, high-speed WiFi, and secure parking. Ideal for students of nearby colleges.',
  5: 'Spacious and modern rental apartments in Sector 62, Noida. Features high-speed WiFi, air conditioning, access to a shared gym, and 100% power backup. Strategically located near major corporate parks.',
  6: 'A cozy and welcoming female-only PG in Whitefield. Offers fully furnished rooms, delicious home-cooked meals, laundry service, and a quiet study room. Perfect for software professionals and students.',
};

export default async function PropertyDetailPage({ params }) {
  // Await params if needed in Next.js 16
  const { id } = await params;
  const propertyId = parseInt(id, 10);
  
  const property = properties.find((p) => p.id === propertyId);

  if (!property) {
    notFound();
  }

  const description = descriptions[property.id] || 'A beautiful and comfortable accommodation option with premium amenities and prime location. Perfect for students and working professionals looking for a hassle-free stay.';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16 transition-colors duration-300">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back button */}
        <div className="mb-6">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            <HiOutlineChevronLeft className="w-5 h-5" />
            Back to Properties
          </Link>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Columns - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image & Header */}
            <div className="glass-card overflow-hidden glow">
              <div className="relative h-[300px] sm:h-[400px] w-full">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                
                {/* Favorite button */}
                <div className="absolute top-4 right-4">
                  <FavoriteButton propertyId={property.id} />
                </div>

                {/* Badge Overlay */}
                <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-purple-600 text-white text-xs font-bold shadow-md">
                    {property.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-white text-xs font-bold shadow-md ${
                    property.gender === 'Male' ? 'bg-blue-600' :
                    property.gender === 'Female' ? 'bg-pink-600' : 'bg-indigo-600'
                  }`}>
                    {property.gender} Preference
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                        {property.name}
                      </h1>
                      {property.verified && (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold border border-green-500/20">
                          <HiOutlineCheckBadge className="w-4 h-4" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                      <HiOutlineMapPin className="w-4 h-4 text-purple-500" />
                      <span>{property.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 px-4 py-2 rounded-2xl self-start sm:self-center">
                    <HiOutlineStar className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-gray-900 dark:text-white">{property.rating}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">({property.reviews} reviews)</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-slate-800 my-6" />

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">About this accommodation</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                  {description}
                </p>
              </div>
            </div>

            {/* Amenities Section */}
            <div className="glass-card p-6 sm:p-8 glow">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Offered Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {property.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || HiOutlineShieldCheck;
                  return (
                    <div
                      key={amenity}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/30 text-center transition-all duration-300 hover:scale-105"
                    >
                      <IconComponent className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2" />
                      <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Accommodation Policies */}
            <div className="glass-card p-6 sm:p-8 glow">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Stay Policies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                  <span><strong>Security Deposit:</strong> 1 month rent (refundable).</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                  <span><strong>Notice Period:</strong> 30 days prior to move out.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                  <span><strong>Gate Timing:</strong> 10:30 PM (Flexible for work/college).</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                  <span><strong>Visitors Policy:</strong> Allowed in common areas during daytime.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card (Sticky) */}
          <div className="space-y-6">
            <div className="glass-card p-6 sm:p-8 glow sticky top-24 border-purple-500/10">
              <div className="mb-6">
                <span className="text-xs text-gray-400 uppercase font-semibold block mb-1">Monthly Rent</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold gradient-text">
                    ₹{property.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">/month</span>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium mt-1 block">
                  ✓ Maintenance & cleaning included
                </span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/30 text-xs text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2 mb-1.5 font-semibold text-gray-800 dark:text-gray-200">
                    <HiOutlineUserGroup className="w-4 h-4 text-purple-500" />
                    <span>Sharing Options</span>
                  </div>
                  <p>Single, Double & Triple occupancy available. Prices may vary.</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/30 text-xs text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2 mb-1.5 font-semibold text-gray-800 dark:text-gray-200">
                    <HiOutlineShieldCheck className="w-4 h-4 text-purple-500" />
                    <span>Safety Standard</span>
                  </div>
                  <p>CCTV security, biometric entry, and 24/7 on-site warden.</p>
                </div>
              </div>

              {/* Book Now Button */}
              <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow mb-3 flex items-center justify-center gap-2">
                Book Instant Visit
              </button>

              {/* Contact Host */}
              <button className="w-full py-3.5 rounded-xl glass-card text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 font-semibold text-sm transition-colors text-center">
                Contact Host / Manager
              </button>

              <div className="text-center mt-4">
                <span className="text-[11px] text-gray-400">
                  No booking fee • Free cancellation within 24 hrs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
