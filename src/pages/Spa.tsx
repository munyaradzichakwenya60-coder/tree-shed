import PageHero from '@/components/PageHero';
import AmenitiesSection from '@/components/AmenitiesSection';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import SmartImage from '@/components/SmartImage';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { Sparkles, Waves, Leaf, Moon } from 'lucide-react';

export default function SpaPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Wellness & Relaxation"
          title="Garden Pool & Wellness"
          subtitle="A quiet garden sanctuary framed by Bulawayo msasa trees. Refreshing pool, thatched gazebos, and in-room or poolside massage rituals."
          breadcrumb={BREADCRUMBS.spa}
          imageSrc={TREESHED_ASSETS.spaPool}
          size="lg"
        />
      }
    >
      <AmenitiesSection />

      <section className="container py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal delay={0}>
          {({ ref }) => (
            <div ref={ref}>
              <div className="eyebrow">
                <span className="w-12 h-[1px] bg-gold" />
                <span className="eyebrow-label text-navy/70">Signature rituals</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-navy leading-[1.05] mb-7">
                Unwind under the <span className="italic text-gold">msasa canopy.</span>
              </h2>
              <div className="space-y-4 text-charcoal/75 text-[15px] leading-[1.9] max-w-xl">
                <p>
                  Set within our peaceful garden courtyard, TreeShed’s wellness space offers a quiet retreat
                  after a day of meetings in Bulawayo or safari in Matobo Hills. Relax by the outdoor pool,
                  enjoy fresh juices on the veranda, or arrange a private massage treatment.
                </p>
              </div>

              <ul className="space-y-4 mt-8 max-w-xl">
                {[
                  { Icon: Sparkles, title: 'Full Body Swedish Massage', dur: '60 min · US$50' },
                  { Icon: Waves, title: 'Aromatherapy & Deep Tissue Massage', dur: '75 min · US$65' },
                  { Icon: Leaf, title: 'Head, Neck & Back Relief Massage', dur: '45 min · US$35' },
                  { Icon: Moon, title: 'Garden Poolside Refreshment & Lounge', dur: 'All day access' },
                ].map((t) => (
                  <li
                    key={t.title}
                    className="flex items-center justify-between p-5 bg-white border border-gold/10 rounded-sm hover:border-gold/40 hover:shadow-photo transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-all">
                        <t.Icon className="w-5 h-5 stroke-[1.6]" />
                      </span>
                      <div>
                        <p className="font-semibold text-navy">{t.title}</p>
                        <p className="text-xs text-charcoal/60">with in-house therapist</p>
                      </div>
                    </div>
                    <p className="font-serif text-xl text-gold">{t.dur}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>

        <Reveal delay={1}>
          {({ ref }) => (
            <div ref={ref} className="relative h-[560px] max-lg:h-[460px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[36rem]">
              <div className="absolute top-0 right-0 w-[65%] h-[65%] rounded-sm overflow-hidden shadow-photo group">
                <SmartImage
                  src={TREESHED_ASSETS.spaPool}
                  alt="Garden Pool & Gazebo Lounge"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-[58%] h-[52%] rounded-sm overflow-hidden shadow-photo border-[6px] border-cream group">
                <SmartImage
                  src={TREESHED_ASSETS.spaGarden}
                  alt="Garden Pool & Relaxation Sanctuary"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
            </div>
          )}
        </Reveal>
      </section>

      <StatsNewsletterSection />
    </PageShell>
  );
}
