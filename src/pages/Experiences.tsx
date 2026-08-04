import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import SmartImage from '@/components/SmartImage';
import { Link } from 'react-router-dom';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';
import { Ship, Compass, Wine, Camera } from 'lucide-react';

const EXPERIENCES = [
  {
    Icon: Compass,
    title: 'Matobo Hills Day Safari & Rhino Tracking',
    meta: 'Full day · From US$ 120',
    caption:
      'Explore UNESCO World Heritage Matobo National Park, World’s View, Cecil Rhodes grave site, ancient rock art caves, and guided tracking of wild rhinos.',
    prompt:
      'Matobo Hills granite rockkopje landscape Bulawayo Zimbabwe, wild rhino, acacia tree, golden hour, travel editorial photography',
  },
  {
    Icon: Ship,
    title: 'Khami Ruins Heritage Tour',
    meta: 'Half day · From US$ 45',
    caption:
      'Discover the 15th-century stone terraces and royal court walls of Khami Ruins National Monument, Zimbabwe’s second-largest ancient stone city.',
    prompt:
      'Ancient stone ruins of Khami Zimbabwe, stone terrace walls, baobab tree, warm sunlight, archaeological travel photography',
  },
  {
    Icon: Wine,
    title: 'Bulawayo Railway & Natural History Tour',
    meta: '3 hours · From US$ 30',
    caption:
      'A guided cultural outing visiting Africa’s largest Natural History Museum and the vintage steam engine collections of the Bulawayo Railway Museum.',
    prompt:
      'Vintage steam train engine at Bulawayo railway museum Zimbabwe, warm morning sunlight, heritage travel photography',
  },
  {
    Icon: Camera,
    title: 'Bulawayo City & Craft Market Walk',
    meta: '3 hours · From US$ 25',
    caption:
      'Walk Bulawayo’s wide tree-lined avenues, historical colonial architecture, art galleries, and vibrant local craft markets with a knowledgeable local guide.',
    prompt:
      'Bulawayo city street, historic colonial architecture, jacaranda trees in bloom, sunny day, Zimbabwean travel editorial',
  },
];

export default function ExperiencesPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Curated experiences"
          title="Explore Bulawayo & Beyond."
          subtitle="Handcrafted day trips and local experiences arranged by TreeShed’s concierge team for guests discovering Matobo Hills and Bulawayo."
          breadcrumb={BREADCRUMBS.experiences}
          imageSrc={TREESHED_ASSETS.experiences[0]}
        />
      }
    >
      <section className="container py-24">
        <SectionHeader
          eyebrow="Fewer than 12 per season"
          title='Experiences that <span className="italic text-gold">leave a memory.</span>'
          subtitle="No crowded tours. No buses. Every experience below is hosted exclusively for you, the way you would want to travel with a friend on this island."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((e, i) => (
            <Reveal key={e.title} delay={i as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <article
                  ref={ref}
                  className="group bg-white border border-gold/10 rounded-sm overflow-hidden card-lift grid grid-cols-1 md:grid-cols-5 h-full"
                >
                  <div className="md:col-span-2 relative h-60 md:h-auto overflow-hidden">
                    <SmartImage
                      src={TREESHED_ASSETS.experiences[i % TREESHED_ASSETS.experiences.length]}
                      alt={e.title}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="md:col-span-3 p-7 sm:p-8 flex flex-col">
                    <div className="flex items-start justify-between gap-6 mb-4">
                      <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold group-hover:bg-gold group-hover:text-charcoal transition-all shrink-0">
                        <e.Icon className="w-5 h-5 stroke-[1.6]" />
                      </span>
                      <span className="font-serif text-xl text-gold">{e.meta}</span>
                    </div>
                    <h3 className="font-serif text-3xl text-navy mb-3 leading-tight">
                      {e.title}
                    </h3>
                    <p className="text-charcoal/70 text-[14.5px] leading-[1.85] mb-6">
                      {e.caption}
                    </p>
                    <Link
                      to={ROUTES.contact}
                      className="text-[11px] tracking-[0.25em] uppercase font-bold text-navy hover:text-gold mt-auto"
                    >
                      Book with Concierge →
                    </Link>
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
