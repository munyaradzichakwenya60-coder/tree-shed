import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import BookingForm from '@/components/BookingForm';
import RoomCard, { DEFAULT_ROOMS } from '@/components/RoomCard';
import { ROUTES } from '@/lib/routes';
import { TREESHED_ASSETS } from '@/lib/page-utils';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';

export default function RoomsPage() {
  const gridRef = useReveal<HTMLDivElement>();
  return (
    <div className="min-h-screen bg-cream text-charcoal overflow-x-hidden">
      <Navbar tone="white" />
      <main>
        <PageHero
          eyebrow="Accommodations"
          title="Rooms & Suites"
          subtitle="Each room opens onto a quieter side of Bulawayo, with garden views, pressed linen, and the kind of rest that keeps guests returning."
          breadcrumb={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Rooms', href: ROUTES.rooms },
          ]}
          imageSrc={TREESHED_ASSETS.roomsHero}
          size="md"
        />

        <div className="px-6 lg:px-16 relative z-20">
          <div className="max-w-6xl mx-auto -mt-20">
            <BookingForm />
          </div>
        </div>

        <section className="container py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-10 h-[1px] bg-gold" aria-hidden />
              <span className="eyebrow-label text-navy/70">Our signature collection</span>
              <span className="w-10 h-[1px] bg-gold" aria-hidden />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.05] mb-4">
              A retreat for every <span className="italic text-gold">mood</span>
            </h2>
            <p className="text-charcoal/70 text-[15px] leading-[1.85] max-w-2xl mx-auto">
              From compact business stays to generous family rooms, every key opens to a considered
              layout, garden calm, and a breakfast table waiting on the veranda.
            </p>
          </div>

          <div
            ref={gridRef.ref}
            className={cn(
              'flex flex-col gap-8 reveal',
              gridRef.visible && 'is-visible'
            )}
          >
            {DEFAULT_ROOMS.map((room, i) => (
              <RoomCard key={room.id} room={room} reverse={i % 2 === 1} index={i} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
