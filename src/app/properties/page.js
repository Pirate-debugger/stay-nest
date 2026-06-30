import { Suspense } from 'react';
import PropertiesList from './PropertiesList';

export const metadata = {
  title: 'StayNest — Browse Accommodations',
  description: 'Search and filter verified student PGs, hostels, and co-living spaces near your university or office.',
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">
              Loading accommodations...
            </p>
          </div>
        </div>
      }
    >
      <PropertiesList />
    </Suspense>
  );
}
