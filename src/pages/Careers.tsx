import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { ChefHat, Flower2, Compass, Wine, Sparkles, Waves } from 'lucide-react';

const ROLES = [
  {
    role: 'Reception & Guest Relations Concierge',
    dept: 'Front Office',
    from: 'Competitive Lodge Salary',
    prompt:
      'Lodge reception desk Bulawayo, smiling Zimbabwean concierge woman on telephone, boutique lodge lobby interior, editorial',
    bullets: [
      'Assist arriving guests with check-in, room assignments & transfers',
      'Help guests arrange Matobo day safaris, city tours & local bookings',
      'Be the warm, professional face of TreeShed at reception',
    ],
  },
  {
    role: 'Chef de Cuisine & Kitchen Manager',
    dept: 'Dining & Catering',
    from: 'Competitive Lodge Salary',
    prompt:
      'Chef plating breakfast spread on hotel veranda table, tropical garden background, culinary editorial photography',
    bullets: [
      'Oversee daily breakfast spreads, lunch orders, & event catering',
      'Manage kitchen team, ingredient sourcing, and hygiene standards',
      'Create seasonal Zimbabwean and international lodge menus',
    ],
  },
  {
    role: 'Housekeeping Specialist',
    dept: 'Lodge Operations',
    from: 'Competitive Lodge Salary',
    prompt:
      'Housekeeper preparing crisp cream linen bed in guest room, sunlight filtering through window, boutique hotel',
    bullets: [
      'Maintain pristine cleanliness across all 20 guest rooms & suites',
      'Ensure high standards of linen, bathroom amenities, and room care',
      'Assist with turn-down service and laundry management',
    ],
  },
  {
    role: 'Event & Conference Coordinator',
    dept: 'Events & Conferences',
    from: 'Competitive Lodge Salary',
    prompt:
      'Conference room coordinator adjusting presentation setup for delegates, corporate venue, warm professional light',
    bullets: [
      'Coordinate corporate workshops and seminars up to 120 delegates',
      'Manage venue setups, AV equipment, and catering logistics',
      'Host private banquets, family functions, and garden weddings',
    ],
  },
];

const VALUES = [
  { Icon: Flower2, title: 'Boutique Lodge', meta: 'Independent hospitality' },
  { Icon: Waves, title: 'Great Culture', meta: 'Supportive team environment' },
  { Icon: Compass, title: 'Career Growth', meta: 'Training & advancement' },
  { Icon: Sparkles, title: 'Bulawayo Based', meta: 'Convenient 3A Fife St location' },
  { Icon: Wine, title: 'Performance Bonus', meta: 'Tied to guest satisfaction' },
  { Icon: ChefHat, title: 'Daily Meals', meta: 'Complimentary staff lunch' },
];

export default function CareersPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Join TreeShed"
          title="Career Opportunities."
          subtitle="We are always seeking warm, dedicated hospitality professionals to join our lodge team in Bulawayo. If you care about detail and authentic service, reach out."
          breadcrumb={BREADCRUMBS.careers}
          imageSrc={TREESHED_ASSETS.careers[0]}
        />
      }
    >
      <section className="container py-20">
        <SectionHeader
          eyebrow="Why TreeShed"
          title='Six reasons to <span className="italic text-gold">build your career with us.</span>'
          subtitle="Join a growing hospitality brand in Zimbabwe with expansion plans across the country."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) as 0 | 1 | 2}>
              {({ ref }) => (
                <div
                  ref={ref}
                  className="p-7 bg-white rounded-sm border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group h-full"
                >
                  <span className="w-12 h-12 rounded-full bg-gold/10 grid place-items-center text-gold mb-5 group-hover:bg-gold group-hover:text-charcoal transition-all">
                    <v.Icon className="w-5 h-5 stroke-[1.6]" />
                  </span>
                  <h3 className="font-serif text-2xl text-navy leading-tight mb-1">{v.title}</h3>
                  <p className="text-charcoal/55 text-sm">{v.meta}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container pb-28">
        <SectionHeader
          eyebrow="Open positions · TreeShed Bulawayo"
          title='Current <span className="italic text-gold">opportunities.</span>'
          subtitle="Send an email to info@treeshed.co.zw with your CV and a brief note about the position."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {ROLES.map((r, i) => (
            <Reveal key={r.role} delay={i as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <article
                  ref={ref}
                  className="group bg-white border border-gold/10 rounded-sm overflow-hidden card-lift grid grid-cols-1 md:grid-cols-5 h-full"
                >
                  <div className="md:col-span-2 relative h-56 md:h-auto overflow-hidden">
                    <img
                      src={TREESHED_ASSETS.careers[i % TREESHED_ASSETS.careers.length]}
                      alt={r.role}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="md:col-span-3 p-7 sm:p-8 flex flex-col justify-between gap-5">
                    <div>
                      <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-gold">
                        {r.dept}
                      </span>
                      <h3 className="font-serif text-3xl text-navy my-2 leading-tight">{r.role}</h3>
                      <p className="font-serif text-xl text-gold/90 mb-5">{r.from}</p>
                      <ul className="space-y-2.5">
                        {r.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-charcoal/70 text-[14px] leading-[1.7]"
                          >
                            <span className="mt-[0.4rem] w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href="mailto:info@treeshed.co.zw"
                      className="btn btn-primary self-start"
                    >
                      Apply by email
                    </a>
                  </div>
                </article>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <StatsNewsletterSection />
    </PageShell>
  );
}
