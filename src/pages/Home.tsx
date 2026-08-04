import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BookingForm from '@/components/BookingForm';
import WelcomeSection from '@/components/WelcomeSection';
import AmenitiesSection from '@/components/AmenitiesSection';
import RoomsSection from '@/components/RoomsSection';
import DiningSection from '@/components/DiningSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import GallerySection from '@/components/GallerySection';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <BookingForm />
        <WelcomeSection />
        <RoomsSection />
        <AmenitiesSection />
        <DiningSection />
        <TestimonialsSection />
        <GallerySection />
        <StatsNewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
