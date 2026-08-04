import PageHero from '@/components/PageHero';
import SmartImage from '@/components/SmartImage';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { Link } from 'react-router-dom';
import { BREADCRUMBS, PageShell, Reveal, SectionHeader, TREESHED_ASSETS } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';
import { MonitorPlay, Wifi, CarFront, Coffee, UtensilsCrossed, BedDouble } from 'lucide-react';

const LAYOUTS = [
  { name: 'Theatre setup', capacity: 'Up to 120 delegates' },
  { name: 'Classroom setup', capacity: 'Up to 75 delegates' },
  { name: 'U-shape setup', capacity: 'Up to 40 delegates' },
  { name: 'Boardroom setup', capacity: 'Up to 25 delegates' },
];

const FEATURES = [
  { Icon: MonitorPlay, label: 'Projector, screen and presentation-ready setup' },
  { Icon: Wifi, label: 'Reliable Wi-Fi for meetings, training and hybrid sessions' },
  { Icon: Coffee, label: 'Tea breaks with fresh coffee, pastries and fruit' },
  { Icon: UtensilsCrossed, label: 'Restaurant service for lunch, dinner and private tables' },
  { Icon: BedDouble, label: 'On-site rooms for out-of-town delegates and facilitators' },
  { Icon: CarFront, label: 'Easy parking and central access on 3A Fife Street (Airport Rd)' },
];

export default function ConferenceFacilitiesPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Meetings & events"
          title="Conference Facilities."
          subtitle="A calm, professional venue at TreeShed for workshops, board meetings, training days, and gatherings of up to 120 delegates."
          breadcrumb={BREADCRUMBS.conferenceFacilities}
          imageSrc={TREESHED_ASSETS.conferenceHero}
        />
      }
    >
      <section className="container py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal delay={0}>
          {({ ref }) => (
            <div ref={ref} className="relative h-[560px] max-lg:h-[460px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[36rem]">
              <div className="absolute top-0 left-0 w-[68%] h-[70%] rounded-sm overflow-hidden shadow-photo group">
                <SmartImage
                  src={TREESHED_ASSETS.conferenceHero}
                  alt="Conference and event space at TreeShed"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[54%] h-[52%] rounded-sm overflow-hidden shadow-photo border-[6px] border-cream group">
                <SmartImage
                  src={TREESHED_ASSETS.dining[0]}
                  alt="Tea break and dining service for conference guests"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute left-[60%] top-[14%] bg-gold text-charcoal px-5 py-4 shadow-photo rounded-sm max-w-[220px] ring-1 ring-charcoal/10">
                <p className="font-serif text-2xl leading-none mb-1">120</p>
                <p className="text-[10px] tracking-[0.22em] uppercase font-bold opacity-80">
                  Delegate capacity
                </p>
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={1}>
          {({ ref }) => (
            <div ref={ref}>
              <div className="eyebrow">
                <span className="w-12 h-[1px] bg-gold" />
                <span className="eyebrow-label text-navy/70">Professional without feeling cold</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-navy leading-[1.05] mb-7">
                Meetings that feel <span className="italic text-gold">well hosted.</span>
              </h2>
              <div className="space-y-4 text-charcoal/75 text-[15px] leading-[1.9] max-w-xl mb-8">
                <p>
                  TreeShed works especially well for corporate workshops, strategy sessions,
                  training programs, private launches, and association meetings that need a venue
                  with warmth, order, and good service.
                </p>
                <p>
                  Guests can move from registration to tea break to lunch without ever feeling
                  rushed, and teams travelling in from outside Bulawayo can stay on the same
                  grounds instead of splitting accommodation and venue across town.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {LAYOUTS.map((layout, i) => (
                  <div
                    key={layout.name}
                    className="p-5 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <p className="font-serif text-2xl text-navy mb-1">{layout.name}</p>
                    <p className="text-sm text-charcoal/65">{layout.capacity}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link to={ROUTES.contact} className="btn btn-primary">
                  Request Conference Quote
                </Link>
                <Link
                  to={ROUTES.dining}
                  className="btn btn-secondary"
                >
                  View Catering & Dining
                </Link>
              </div>
            </div>
          )}
        </Reveal>
      </section>

      <section className="container pb-24 lg:pb-28">
        <SectionHeader
          eyebrow="What is included"
          title='Everything needed for a <span className="italic text-gold">smooth day.</span>'
          subtitle="The venue works best when guests can meet, eat, and stay in one place. TreeShed is set up to make that easy."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ Icon, label }, i) => (
            <Reveal key={label} delay={(i % 3) as 0 | 1 | 2}>
              {({ ref }) => (
                <div
                  ref={ref}
                  className="p-6 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all flex items-start gap-4 h-full"
                >
                  <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </span>
                  <p className="text-sm leading-[1.8] text-charcoal/75">{label}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container pb-24 lg:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Restaurant & Dining',
              body: 'Freshly prepared meals, tea breaks, plated lunches, and private group tables without moving guests off-site.',
              href: ROUTES.dining,
              image: TREESHED_ASSETS.dining[1],
            },
            {
              title: 'Rooms for Delegates',
              body: 'Convenient overnight stays for speakers, facilitators, and out-of-town teams who need everything in one place.',
              href: ROUTES.rooms,
              image: TREESHED_ASSETS.roomCards[0],
            },
            {
              title: 'Weddings & Private Events',
              body: 'The same calm grounds also host intimate celebrations, family functions, and polished private gatherings.',
              href: ROUTES.weddings,
              image: TREESHED_ASSETS.galleryTiles[0],
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2}>
              {({ ref }) => (
                <div ref={ref as React.Ref<HTMLDivElement>} className="h-full">
                  <a
                    href={item.href}
                    className="group bg-white border border-gold/10 rounded-sm overflow-hidden hover:border-gold/40 hover:shadow-photo transition-all card-lift block h-full"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover img-zoom"
                      />
                    </div>
                    <div className="p-7">
                      <h3 className="font-serif text-3xl text-navy mb-3">{item.title}</h3>
                      <p className="text-charcoal/70 text-[14.5px] leading-[1.8]">{item.body}</p>
                    </div>
                  </a>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <StatsNewsletterSection />
    </PageShell>
  );
}
