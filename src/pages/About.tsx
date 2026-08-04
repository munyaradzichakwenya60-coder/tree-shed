import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import { BREADCRUMBS, PageShell, Reveal, TREESHED_ASSETS } from '@/lib/page-utils';
import { Award, MapPin, Heart, Compass } from 'lucide-react';

export default function AboutPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Our story"
          title="About TreeShed"
          subtitle="A warm Bulawayo guest lodge shaped by care, consistency, and the kind of hospitality that feels personal from arrival to checkout."
          breadcrumb={BREADCRUMBS.about}
          imageSrc={TREESHED_ASSETS.aboutStory}
        />
      }
    >
      <section className="container py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal delay={0}>
          {({ ref }) => (
            <div ref={ref} className="relative h-[560px] max-lg:h-[460px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[36rem]">
              <div className="absolute top-0 left-0 w-[65%] h-[70%] rounded-sm overflow-hidden shadow-photo group">
                <img
                  src={TREESHED_ASSETS.aboutStory}
                  alt="Family story"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-sm overflow-hidden shadow-photo border-[6px] border-cream group">
                <img
                  src={TREESHED_ASSETS.welcome[1]}
                  alt="Vintage heritage"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute left-[62%] top-[66%] w-28 h-[1px] bg-gold" />
            </div>
          )}
        </Reveal>

        <Reveal delay={1}>
          {({ ref }) => (
            <div ref={ref}>
              <div className="eyebrow">
                <span className="w-12 h-[1px] bg-gold" />
                <span className="eyebrow-label text-navy/70">Founder Elton Chivunga · 3A Fife St, Bulawayo</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-navy leading-[1.05] mb-7">
                A vision, a restoration, a <span className="italic text-gold">sanctuary in Bulawayo.</span>
              </h2>
              <div className="space-y-4 text-charcoal/75 text-[15px] leading-[1.9] max-w-xl">
                <p>
                  Founded by Zimbabwean entrepreneur Elton Chivunga following an inspiring vision,
                  TreeShed Guest Lodge was registered in March 2020. In 2023, the property was acquired from
                  businessman Demetreous Economou and underwent three years of painstaking, comprehensive renovation.
                </p>
                <p>
                  Today, TreeShed stands transformed as a 20-room boutique guest lodge along Airport Road on 3A Fife Street.
                  Featuring eco-friendly amenities, 24/7 power backup, state-of-the-art conference facilities for up to 120 people,
                  and lush gardens, we deliver warm Zimbabwean hospitality every day.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 mt-10">
                {[
                  { Icon: Award, title: '20 Rooms', caption: 'Ensuite & executive suites' },
                  { Icon: MapPin, title: '3A Fife St', caption: 'Convenient Airport Rd location' },
                  { Icon: Heart, title: '120 Pax', caption: 'Conference & event venue' },
                  { Icon: Compass, title: 'Matobo', caption: 'Easy day-trip safari access' },
                ].map(({ Icon, title, caption }, i) => (
                  <div
                    key={title}
                    className="p-5 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold mb-3 group-hover:bg-gold group-hover:text-charcoal transition-all">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </span>
                    <p className="font-serif text-2xl text-navy leading-none mb-1">{title}</p>
                    <p className="text-xs text-charcoal/60">{caption}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Reveal>
      </section>

      <TestimonialsSection />
      <StatsNewsletterSection />
    </PageShell>
  );
}
