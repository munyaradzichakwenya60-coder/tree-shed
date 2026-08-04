import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { FAQ } from './Policies';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function FAQPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Questions"
          title="FAQ: Frequently Asked."
          subtitle="Every question guests asked in 2025, sorted by frequency. If you don’t see yours below, we will answer within the hour."
          breadcrumb={BREADCRUMBS.faq}
          imageSrc={TREESHED_ASSETS.lodgeInterior}
        />
      }
    >
      <FAQ />
      <section className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { Icon: MapPin, title: 'Address', line1: '3A Fife Street (Airport Rd)', line2: 'Bulawayo, Zimbabwe' },
            { Icon: Phone, title: 'Reception', line1: '+263 71 753 3563', line2: '24 hrs · 7 days a week' },
            { Icon: Mail, title: 'Email', line1: 'info@treeshed.co.zw', line2: 'replies within 60 minutes' },
            { Icon: Clock, title: 'Check-in/out', line1: 'Check-in: 14:00', line2: 'Check-out: 10:00 · Reception 24/7' },
          ].map((i, idx) => (
            <Reveal key={i.title} delay={idx as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <div
                  ref={ref}
                  className="p-7 bg-white rounded-sm border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group h-full"
                >
                  <span className="w-12 h-12 rounded-full bg-gold/10 grid place-items-center text-gold mb-4 group-hover:bg-gold group-hover:text-charcoal transition-all">
                    <i.Icon className="w-5 h-5 stroke-[1.6]" />
                  </span>
                  <h4 className="font-serif text-2xl text-navy mb-2 leading-none">{i.title}</h4>
                  <p className="text-charcoal/75 text-sm leading-snug">{i.line1}</p>
                  <p className="text-charcoal/50 text-xs mt-1">{i.line2}</p>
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
