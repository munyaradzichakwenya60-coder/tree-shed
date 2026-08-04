import useReveal from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Bath, BedDouble, Maximize2, Wifi, ArrowRight } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { TREESHED_ASSETS } from '@/lib/page-utils';

type Room = {
  name: string;
  sub: string;
  price: string;
  from: string;
  size: string;
  beds: string;
  bath: string;
  imageSrc: string;
  tag: string;
};

const ROOMS: Room[] = [
  {
    name: 'Deluxe Executive',
    sub: 'King bed · Ensuite · Dressing room',
    price: 'US$155',
    from: 'Per night · B&B',
    size: '32 m²',
    beds: 'King bed',
    bath: 'Ensuite shower',
    tag: 'Signature',
    imageSrc: TREESHED_ASSETS.roomCards[0],
  },
  {
    name: 'Deluxe Double',
    sub: 'Double bed · Ensuite · Garden view',
    price: 'US$120',
    from: 'Per night · B&B',
    size: '26 m²',
    beds: 'Double bed',
    bath: 'Ensuite shower',
    tag: 'Most booked',
    imageSrc: TREESHED_ASSETS.roomCards[1],
  },
  {
    name: 'Standard Single',
    sub: 'Single bed · Shared bathroom · TV',
    price: 'US$65',
    from: 'Per night · B&B',
    size: '16 m²',
    beds: 'Single bed',
    bath: 'Shared bathroom',
    tag: 'Great value',
    imageSrc: TREESHED_ASSETS.roomCards[2],
  },
];

export default function RoomsSection() {
  const wrap = useReveal<HTMLElement>();
  const head = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn('relative py-28 bg-white overflow-hidden reveal', wrap.visible && 'is-visible')}
    >
      <div
        className="pointer-events-none absolute left-[-260px] top-24 opacity-[0.05] crest-pattern-gold rotate-12"
        style={{ backgroundSize: '620px' }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div
          ref={head.ref}
          className={cn(
            'max-w-3xl mx-auto text-center mb-16 reveal',
            head.visible && 'is-visible'
          )}
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-10 h-[1px] bg-gold" aria-hidden="true" />
            <span className="eyebrow-label text-navy/70">Four room categories</span>
            <span className="w-10 h-[1px] bg-gold" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[52px] text-navy leading-[1.1] mb-5">
            Rooms &amp; <span className="italic text-gold">Rates</span>
          </h2>
          <p className="text-charcoal/70 text-[15px] leading-[1.8] max-w-2xl mx-auto">
            Four categories, all made up with pressed linen. Every room includes breakfast on the
            veranda, fast fiber Wi‑Fi, and a fridge stocked with complimentary bottled water from
            the Matopo Hills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.map((r, i) => {
            const rRef = useReveal<HTMLDivElement>();
            return (
              <article
                key={r.name}
                ref={rRef.ref}
                className={cn(
                  'group bg-white rounded-sm overflow-hidden card-lift border border-navy-100 reveal',
                  rRef.visible && 'is-visible'
                )}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="relative h-72 overflow-hidden">
                <SmartImage
                  src={r.imageSrc}
                  alt={r.name}
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute top-5 left-5 px-3.5 py-1.5 bg-gold/95 text-white text-[10px] font-bold tracking-[0.22em] uppercase rounded-sm shadow-md">
                    {r.tag}
                  </span>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[11px] tracking-[0.25em] uppercase text-white/70 mb-1">
                      {r.sub}
                    </p>
                    <h3 className="font-serif text-2xl leading-tight">{r.name}</h3>
                  </div>
                </div>

                <div className="px-7 pt-7 pb-8">
                  <div className="grid grid-cols-4 gap-2 mb-6 text-navy/70 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-gold" />
                      <span className="truncate">{r.size}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5 text-gold" />
                      <span className="truncate">{r.beds}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-gold" />
                      <span className="truncate">{r.bath}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5 text-gold" />
                      <span className="truncate">Fiber</span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between pt-4 border-t border-navy/10">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-charcoal/50 mb-1">
                        {r.from}
                      </p>
                      <p className="font-serif text-3xl text-navy">
                        {r.price}
                      </p>
                    </div>
                    <Link
                      to="/rooms"
                      className="group/btn btn btn-secondary px-5 py-3 text-[10px] tracking-[0.22em]"
                    >
                      Details
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
