import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { ShieldCheck, Calendar, CreditCard, Dog, Info } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const POLICIES = [
  {
    Icon: Calendar,
    title: 'Check-in · Check-out',
    items: [
      'Check-in from 14:00 · Check-out until 10:00',
      'Early check-in from 10:00 (US$ 30, subject to availability)',
      'Late check-out until 16:00 (US$ 40, subject to availability)',
      'Luggage storage and reception assistance complimentary',
    ],
  },
  {
    Icon: CreditCard,
    title: 'Cancellation & Deposit',
    items: [
      'Deposit or guarantee required to confirm bookings',
      'Cancellation free up to 7 days prior to arrival date',
      'Within 7 days: 50% of total stay charged',
      'Same-day cancellation or no-show: 100% charged',
    ],
  },
  {
    Icon: ShieldCheck,
    title: 'Children & Families',
    items: [
      'Children of all ages are welcome at TreeShed',
      'Deluxe Double & Twin rooms accommodate families comfortably',
      'Children under 3 stay free with parents',
      'Extra rollaway bedding available upon request',
    ],
  },
  {
    Icon: Dog,
    title: 'Pets & House Rules',
    items: [
      'Service animals welcome with advance notice',
      'Non-smoking in all enclosed guest rooms',
      'Designated outdoor garden smoking areas available',
      'Quiet hours observed after 22:00 in residential wings',
    ],
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How far is TreeShed Guest Lodge from the airport and city center?',
    a: 'TreeShed is located at 3A Fife Street, Bulawayo, along Airport Road. Joshua Mqabuko Nkomo International Airport is a quick 15-20 minute drive, and Bulawayo CBD is just 2 minutes away.',
  },
  {
    q: 'Is breakfast included in my room rate?',
    a: 'Yes, a fresh bed & breakfast spread is included with all room categories, served daily in the dining lounge or garden veranda.',
  },
  {
    q: 'Do you have backup power during load-shedding?',
    a: 'Yes! TreeShed operates an uninterrupted 24/7 solar and generator back-up power system guaranteeing constant lighting, fast Wi-Fi, air conditioning, and hot water.',
  },
  {
    q: 'Do you offer airport pickups and transfers?',
    a: 'Yes, airport transfers to and from Joshua Mqabuko Nkomo International Airport can be arranged directly with our reception team prior to your arrival.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'We accept Cash (USD), Visa, Mastercard, Ecocash, Swipe / ZimSwitch, and direct bank transfers.',
  },
  {
    q: 'Are conference facilities and private events hosted at TreeShed?',
    a: 'Yes, our conference facility accommodates up to 120 delegates with full AV equipment, Wi-Fi, and custom catering. Our manicured gardens also host private functions and weddings.',
  },
  {
    q: 'What amenities are included in the rooms?',
    a: 'All rooms feature ensuite bathrooms (or private facilities for economy options), fast fiber Wi-Fi, satellite TV, mini-bar fridges, work desks, and daily housekeeping.',
  },
  {
    q: 'Is secure parking available on site?',
    a: 'Yes, we provide free, secure on-site parking with 24-hour security personnel for all resident guests and conference attendees.',
  },
];

export default function PoliciesPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Guest services"
          title="Policies & fine print."
          subtitle="Our house rules, written plainly. If anything below is unclear, call us; a human always answers before the second ring."
          breadcrumb={BREADCRUMBS.policies}
          imageSrc={TREESHED_ASSETS.lodgeExterior}
        />
      }
    >
      <section className="container py-24">
        <SectionHeader
          eyebrow="The essentials"
          title='What to <span className="italic text-gold">know before you arrive.</span>'
          subtitle="We update this page once each year on March 1st. The version below is in effect for the 2026 season."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {POLICIES.map((p, i) => (
            <Reveal key={p.title} delay={i as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <div
                  ref={ref}
                  className="p-8 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group h-full"
                >
                  <span className="w-12 h-12 rounded-full bg-gold/10 grid place-items-center text-gold mb-5 group-hover:bg-gold group-hover:text-charcoal transition-all">
                    <p.Icon className="w-5 h-5 stroke-[1.6]" />
                  </span>
                  <h3 className="font-serif text-3xl text-navy mb-5 leading-tight">{p.title}</h3>
                  <ul className="space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-charcoal/70 text-[14.5px] leading-[1.8]">
                        <span className="mt-[0.48rem] w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <FAQ />
      <StatsNewsletterSection />
    </PageShell>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container py-24">
      <SectionHeader
        eyebrow="Frequently asked"
        title='Small questions, <span className="italic text-gold">answered.</span>'
        subtitle="If you don’t see yours here, call us or write. Most replies arrive before your coffee gets cold."
      />
      <div className="max-w-3xl mx-auto divide-y divide-gold/20 border-y border-gold/20">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="py-6">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-start justify-between gap-6 text-left group"
              >
                <div className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-full bg-gold/10 grid place-items-center text-gold shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-all">
                    <Info className="w-4 h-4 stroke-[1.6]" />
                  </span>
                  <p className="font-serif text-2xl text-navy leading-snug pt-1">{f.q}</p>
                </div>
                <span
                  className={cn(
                    'w-9 h-9 rounded-full border border-gold/40 text-gold grid place-items-center shrink-0 mt-1 transition-all',
                    isOpen && 'bg-gold border-gold text-charcoal rotate-45'
                  )}
                >
                  <span className="block w-3 h-[2px] bg-current" />
                </span>
              </button>
              <div
                className={cn(
                  'grid transition-all duration-500 ease-out',
                  isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="overflow-hidden">
                  <p className="pl-16 text-charcoal/70 text-[14.5px] leading-[1.9] max-w-2xl">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
