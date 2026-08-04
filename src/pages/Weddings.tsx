import PageHero from '@/components/PageHero';
import GallerySection from '@/components/GallerySection';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import SmartImage from '@/components/SmartImage';
import { BREADCRUMBS, PageShell, Reveal, TREESHED_ASSETS } from '@/lib/page-utils';
import { Heart, CalendarRange, Flower2, UtensilsCrossed } from 'lucide-react';

const WEDDING_FEATURES = [
  { Icon: Heart, title: 'Intimate celebrations', meta: 'Garden weddings and private family events' },
  { Icon: Flower2, title: 'Styled spaces', meta: 'Ceremony, reception, and photo-ready lodge corners' },
  { Icon: UtensilsCrossed, title: 'On-site dining', meta: 'Meals, platters, and hosted tables for guests' },
  { Icon: CalendarRange, title: 'Flexible planning', meta: 'Day events, evening functions, and full-stay groups' },
];

export default function WeddingsPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Weddings & private events"
          title="Weddings at TreeShed."
          subtitle="A warm Bulawayo setting for intimate weddings, family functions, and celebrations that feel calm, elegant, and well looked after."
          breadcrumb={BREADCRUMBS.weddings}
          imageSrc={TREESHED_ASSETS.galleryTiles[0]}
        />
      }
    >
      <section className="container py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal delay={0}>
          {({ ref }) => (
            <div ref={ref} className="relative h-[560px] max-lg:h-[460px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[36rem]">
              <div className="absolute top-0 left-0 w-[62%] h-[70%] rounded-sm overflow-hidden shadow-photo group">
                <SmartImage
                  src={TREESHED_ASSETS.galleryTiles[0]}
                  alt="TreeShed wedding and event setting"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[58%] h-[55%] rounded-sm overflow-hidden shadow-photo border-[6px] border-cream group">
                <SmartImage
                  src={TREESHED_ASSETS.dining[1]}
                  alt="Reception dining at TreeShed"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="absolute right-[54%] bottom-[52%] px-4 py-3 bg-gold text-charcoal shadow-photo rounded-sm ring-1 ring-charcoal/10">
                <p className="text-[10px] tracking-[0.22em] uppercase opacity-80 font-bold">Best for</p>
                <p className="font-serif text-2xl leading-none">Intimate events</p>
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={1}>
          {({ ref }) => (
            <div ref={ref}>
              <div className="eyebrow">
                <span className="w-12 h-[1px] bg-gold" />
                <span className="eyebrow-label text-navy/70">Warm, polished, personal</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-navy leading-[1.05] mb-7">
                Celebrations with a <span className="italic text-gold">gentle sense of occasion.</span>
              </h2>
              <div className="space-y-4 text-charcoal/75 text-[15px] leading-[1.9] max-w-xl mb-8">
                <p>
                  TreeShed suits couples and families who want an event that feels cared for rather
                  than overproduced. The grounds photograph beautifully, the rooms keep guests
                  close, and the team can coordinate food, flow, and hosting without making the day
                  feel rigid.
                </p>
                <p>
                  It works especially well for intimate weddings, rehearsal dinners, milestone
                  celebrations, and private gatherings where comfort matters as much as presentation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WEDDING_FEATURES.map(({ Icon, title, meta }, i) => (
                  <div
                    key={title}
                    className="p-5 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group flex items-start gap-4"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-all">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </span>
                    <div>
                      <p className="font-serif text-xl text-navy leading-tight mb-1">{title}</p>
                      <p className="text-xs text-charcoal/60">{meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={`mailto:events@treeshed.co.zw?subject=${encodeURIComponent('TreeShed event enquiry')}`}
                className="btn btn-primary mt-10"
              >
                Request Event Proposal
              </a>
            </div>
          )}
        </Reveal>
      </section>

      <GallerySection />
      <StatsNewsletterSection />
    </PageShell>
  );
}
