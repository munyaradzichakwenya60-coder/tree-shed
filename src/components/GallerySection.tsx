import useReveal from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import { TREESHED_ASSETS } from '@/lib/page-utils';

const SHOTS: { imageSrc: string; span: string; caption: string; location: string }[] = [
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[0],
    span: 'col-span-2 row-span-2',
    caption: 'The Main Lodge',
    location: 'Kumalo · Bulawayo',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[1],
    span: 'col-span-1 row-span-1',
    caption: 'Garden Spa',
    location: 'Wellness',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[2],
    span: 'col-span-1 row-span-1',
    caption: 'Matobo Breakfast',
    location: 'Veranda Dining',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[3],
    span: 'col-span-1 row-span-2',
    caption: 'Garden Courtyard',
    location: 'On the grounds',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[4],
    span: 'col-span-1 row-span-1',
    caption: 'Garden Pool',
    location: 'Resort',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[5],
    span: 'col-span-1 row-span-1',
    caption: 'Garden Weddings',
    location: 'Events',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[6],
    span: 'col-span-1 row-span-1',
    caption: 'Sunset Terrace',
    location: 'Golden hour',
  },
  {
    imageSrc: TREESHED_ASSETS.galleryTiles[7],
    span: 'col-span-1 row-span-1',
    caption: 'Night Reception',
    location: 'After dark',
  },
];

export default function GallerySection() {
  const wrap = useReveal<HTMLElement>();
  const head = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn('relative py-28 bg-white overflow-hidden reveal', wrap.visible && 'is-visible')}
    >
      <div
        className="pointer-events-none absolute left-[-200px] bottom-0 opacity-[0.04] crest-pattern-gold"
        style={{ backgroundSize: '620px' }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div
          ref={head.ref}
          className={cn(
            'flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal',
            head.visible && 'is-visible'
          )}
        >
          <div>
            <div className="eyebrow">
              <span className="w-12 h-[1px] bg-gold" aria-hidden="true" />
              <span className="eyebrow-label text-navy/70">Glimpses of TreeShed</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[52px] text-navy leading-[1.1] max-w-2xl">
              A gallery of <span className="italic text-gold">quiet comfort</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 self-start md:self-auto text-navy text-[11px] font-bold tracking-[0.25em] uppercase hover:text-gold transition-colors"
          >
            View Full Gallery
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {SHOTS.map((s, i) => {
            const tileRef = useReveal<HTMLDivElement>();
            return (
              <div
                key={s.caption}
                ref={tileRef.ref}
                className={cn(
                  'relative group overflow-hidden rounded-sm reveal',
                  s.span,
                  tileRef.visible && 'is-visible'
                )}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <img
                  src={s.imageSrc}
                  alt={s.caption}
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 translate-y-4 group-hover:translate-y-0 opacity-80 group-hover:opacity-100 transition-all duration-500 text-white">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-white/70 mb-1">
                    {s.location}
                  </p>
                  <p className="font-serif text-xl leading-tight">{s.caption}</p>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 grid place-items-center rounded-full bg-white/10 backdrop-blur text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 border border-white/20 hover:bg-gold hover:text-charcoal">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
