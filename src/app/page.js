import Hero from '@/components/Hero';
import SearchFilters from '@/components/SearchFilters';
import FeaturedProperties from '@/components/FeaturedProperties';
import VirtualTour from '@/components/VirtualTour';
import WhyChoose from '@/components/WhyChoose';
import Testimonials from '@/components/Testimonials';
import AppShowcase from '@/components/AppShowcase';
import Pricing from '@/components/Pricing';
import CTABanner from '@/components/CTABanner';

export default function Home() {
  return (
    <main>
      <Hero />
      <SearchFilters />
      <FeaturedProperties />
      <VirtualTour />
      <WhyChoose />
      <Testimonials />
      <AppShowcase />
      <Pricing />
      <CTABanner />
    </main>
  );
}
