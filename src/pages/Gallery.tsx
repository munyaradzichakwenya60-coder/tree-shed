import PageHero from '@/components/PageHero';
import GallerySection from '@/components/GallerySection';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { BREADCRUMBS, PageShell, SectionHeader, Reveal, TREESHED_ASSETS } from '@/lib/page-utils';

const TILES: { imageSrc: string; caption: string; location: string; span: string }[] = [
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[0],
    caption: 'Main Lodge Arrival',
    location: 'Kumalo · Bulawayo',
    span: 'col-span-2 row-span-2',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[1],
    caption: 'Garden Wellness',
    location: 'Quiet corners',
    span: 'col-span-1 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[2],
    caption: 'Breakfast Spread',
    location: 'Veranda dining',
    span: 'col-span-1 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[3],
    caption: 'Poolside Light',
    location: 'Late afternoon',
    span: 'col-span-1 row-span-2',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[4],
    caption: 'Garden Pathways',
    location: 'Across the grounds',
    span: 'col-span-1 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[5],
    caption: 'Event Tables',
    location: 'Private functions',
    span: 'col-span-1 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[6],
    caption: 'Guest Room Details',
    location: 'Across our rooms',
    span: 'col-span-2 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[7],
    caption: 'Veranda Angles',
    location: 'Open-air seating',
    span: 'col-span-1 row-span-1',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[8],
    caption: 'Breakfast Moments',
    location: 'Morning service',
    span: 'col-span-1 row-span-1',
  },
];

export default function GalleryPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Photo gallery"
          title="Frames of TreeShed."
          subtitle="A collection of real moments from the lodge, the grounds, and the rooms guests settle into when they stay with us."
          breadcrumb={BREADCRUMBS.gallery}
          imageSrc={TREESHED_ASSETS.galleryHero}
        />
      }
    >
      <section className="container py-24">
        <SectionHeader
          eyebrow="Recent images from the lodge"
          title='Moments, <span className="italic text-gold">not poses.</span>'
          subtitle="The gallery below uses real TreeShed photography collected from the lodge website, so guests see the property as it actually feels."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {TILES.map((t, i) => (
            <Reveal key={t.caption + i} delay={(i % 4) as 0 | 1 | 2 | 3}>
              {({ ref }) => (
                <div
                  ref={ref}
                  className={`relative overflow-hidden rounded-sm group ${t.span}`}
                >
                  <img
                    src={t.imageSrc}
                    alt={t.caption}
                    className="absolute inset-0 w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-75 group-hover:opacity-100 transition-all duration-500 text-white">
                    <p className="text-[10px] tracking-[0.25em] uppercase text-white/70 mb-1">
                      {t.location}
                    </p>
                    <p className="font-serif text-xl leading-tight">{t.caption}</p>
                  </div>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <GallerySection />
      <StatsNewsletterSection />
    </PageShell>
  );
}
