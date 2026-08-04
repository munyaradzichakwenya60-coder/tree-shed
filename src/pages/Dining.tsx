import PageHero from '@/components/PageHero';
import DiningSection from '@/components/DiningSection';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import SmartImage from '@/components/SmartImage';
import { Link } from 'react-router-dom';
import { BREADCRUMBS, PageShell, SectionHeader, Reveal, TREESHED_ASSETS } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';
import { Coffee, UtensilsCrossed, GlassWater, Users } from 'lucide-react';

const DINING_CARDS = [
  TREESHED_ASSETS.dining[0],
  TREESHED_ASSETS.dining[1],
  TREESHED_ASSETS.galleryTiles[8],
  TREESHED_ASSETS.homeFeature,
];

const VENUES = [
  {
    Icon: Coffee,
    name: 'Breakfast Room',
    time: '07:00 to 10:30',
    caption:
      'Fresh fruit, pastries, eggs to order, cereals, tea, coffee, and the kind of relaxed breakfast service guests remember.',
  },
  {
    Icon: UtensilsCrossed,
    name: 'Restaurant Dining',
    time: '12:30 to 21:30',
    caption:
      'Freshly prepared meals served in a warm, comfortable setting for resident guests, families, and private tables.',
  },
  {
    Icon: GlassWater,
    name: 'Garden Bar & Refreshments',
    time: 'All day',
    caption:
      'Cold drinks, easy afternoon catch-ups, and simple bites that work well after check-in, by the pool, or between meetings.',
  },
  {
    Icon: Users,
    name: 'Private Group Catering',
    time: 'By arrangement',
    caption:
      'Conference lunches, event platters, and hosted group dining tailored for delegates, wedding guests, and lodge events.',
  },
];

export default function DiningPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Restaurant & dining"
          title="Restaurant & Dining."
          subtitle="Freshly prepared meals, relaxed lodge breakfasts, and easy group catering for guests, events, and conference days at TreeShed."
          breadcrumb={BREADCRUMBS.dining}
          imageSrc={TREESHED_ASSETS.dining[0]}
        />
      }
    >
      <DiningSection />

      <section className="container py-24">
        <SectionHeader
          eyebrow="Four ways to dine"
          title='Simple, warm, and <span className="italic text-gold">well prepared.</span>'
          subtitle="Dining at TreeShed is less about ceremony and more about consistency: fresh food, comfortable spaces, and service that feels easy."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VENUES.map((venue, i) => (
            <Reveal key={venue.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <article
                  ref={ref}
                  className="group bg-white border border-gold/10 rounded-sm overflow-hidden card-lift grid grid-cols-1 md:grid-cols-5"
                >
                  <div className="md:col-span-2 relative h-60 md:h-auto overflow-hidden">
                    <SmartImage
                      src={DINING_CARDS[i]}
                      alt={venue.name}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 bg-[#FFD700]/95 text-white text-[10px] font-bold tracking-[0.22em] uppercase rounded-sm shadow-md">
                      {venue.time}
                    </span>
                  </div>
                  <div className="md:col-span-3 p-7 sm:p-8 flex flex-col justify-between gap-5 md:min-h-[300px]">
                    <div>
                      <span className="w-10 h-10 rounded-full bg-[#FFD700]/10 grid place-items-center text-[#FFD700] mb-4 group-hover:bg-[#FFD700] group-hover:text-[#333333] transition-all">
                        <venue.Icon className="w-5 h-5 stroke-[1.6]" />
                      </span>
                      <h3 className="font-serif text-3xl text-[#2E7D32] mb-3 leading-tight">
                        {venue.name}
                      </h3>
                      <p className="text-[#333333]/70 text-[14.5px] leading-[1.85]">
                        {venue.caption}
                      </p>
                    </div>
                    <Link
                      to={ROUTES.contact}
                       className="text-[11px] tracking-[0.25em] uppercase font-bold text-[#2E7D32] hover:text-[#FFD700] self-start"
                    >
                      Ask About Dining →
                    </Link>
                  </div>
                </article>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container pb-24 lg:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0}>
            {({ ref }) => (
              <div ref={ref} className="rounded-sm bg-white border border-gold/10 p-8 sm:p-10">
                <p className="eyebrow-label text-navy/70 mb-4">For overnight guests</p>
                <h3 className="font-serif text-4xl text-navy mb-4 leading-tight">
                  Breakfast that starts the stay well.
                </h3>
                <p className="text-charcoal/70 text-[15px] leading-[1.85]">
                  The breakfast room is designed to feel calm rather than formal, with enough range
                  for business travelers, families, and long-stay guests to settle in at their own
                  pace.
                </p>
              </div>
            )}
          </Reveal>
          <Reveal delay={1}>
            {({ ref }) => (
              <div ref={ref} className="rounded-sm bg-navy-800 text-white border border-gold/20 p-8 sm:p-10">
                <p className="eyebrow-label text-white/70 mb-4">For events & conferences</p>
                <h3 className="font-serif text-4xl mb-4 leading-tight">
                  Meals that support the whole schedule.
                </h3>
                <p className="text-white/80 text-[15px] leading-[1.85] mb-6">
                  Tea breaks, working lunches, plated dinners, and private group service are all
                  available for conference guests, wedding parties, and hosted gatherings.
                </p>
                <Link
                  to={ROUTES.conferenceFacilities}
                  className="btn btn-primary px-8 py-3.5 text-[11px] tracking-[0.22em]"
                >
                  View Conference Facilities
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <StatsNewsletterSection />
    </PageShell>
  );
}
