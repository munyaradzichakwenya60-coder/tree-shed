import useReveal from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ChefHat, Wine, UtensilsCrossed, Leaf, ArrowRight } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { TREESHED_ASSETS } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';

const HIGHLIGHTS = [
  { Icon: ChefHat, label: 'Homemade Matobo breakfast', caption: '7am to 10:30am daily' },
  { Icon: Wine, label: 'Southern African cellar', caption: 'Zim · SA · Cape classics' },
  { Icon: UtensilsCrossed, label: 'A la carte dinner', caption: 'Chef Rumbi | Set + a la carte' },
  { Icon: Leaf, label: 'Garden herbs & vegetables', caption: 'On‑site chef’s garden' },
];

export default function DiningSection() {
  const wrap = useReveal<HTMLElement>();
  const left = useReveal<HTMLDivElement>();
  const right = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn('relative py-28 bg-cream overflow-hidden reveal', wrap.visible && 'is-visible')}
    >
      <div
        className="pointer-events-none absolute right-[-220px] top-0 opacity-[0.05] crest-pattern-gold -rotate-12"
        style={{ backgroundSize: '720px' }}
        aria-hidden="true"
      />

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div
          ref={left.ref}
          className={cn('relative order-2 lg:order-1 reveal', left.visible && 'is-visible')}
        >
          <div className="relative h-[620px]">
            <div className="absolute top-0 left-0 w-[72%] h-[68%] overflow-hidden rounded-sm shadow-photo group">
                <SmartImage
                  src={TREESHED_ASSETS.dining[0]}
                  alt="Veranda breakfast room at TreeShed lodge"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
            </div>
            <div className="absolute bottom-0 right-0 w-[58%] h-[48%] overflow-hidden rounded-sm shadow-photo border-[6px] border-cream group">
                <SmartImage
                  src={TREESHED_ASSETS.dining[1]}
                  alt="Chef plated Zimbabwean dinner at TreeShed"
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
            </div>
            <div className="absolute left-[70%] top-24 bg-gold text-charcoal px-5 py-4 shadow-photo rounded-sm max-w-[200px] ring-1 ring-charcoal/10">
              <p className="font-serif text-2xl leading-none mb-1">4</p>
              <p className="text-[10px] tracking-[0.22em] uppercase font-bold opacity-80">
                Venues on the grounds
              </p>
            </div>
          </div>
        </div>

        <div
          ref={right.ref}
          className={cn('order-1 lg:order-2 reveal reveal-delay-1', right.visible && 'is-visible')}
        >
          <div className="eyebrow">
            <span className="w-12 h-[1px] bg-gold" aria-hidden="true" />
            <span className="eyebrow-label text-navy/70">Slow mornings · long evenings</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] text-navy leading-[1.05] mb-7">
            Dining <span className="italic text-gold">&amp; Garden Bar</span>
          </h2>
          <p className="text-charcoal/75 text-[15px] leading-[1.85] max-w-lg mb-10">
            Breakfast is our favourite meal and it shows. Fresh Msasa honey from a hive on the
            property, homemade granola with Matopo dried fruit, warm scones with jam and cream, and
            a chef on call if you&rsquo;d rather have eggs Benedict, a full Zimbabwean breakfast,
            or something vegan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {HIGHLIGHTS.map(({ Icon, label, caption }, i) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 rounded-sm bg-white border border-navy-100 hover:border-navy-300 hover:shadow-[0_20px_45px_-20px_rgba(46,125,50,0.35)] transition-all duration-300 group"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="w-11 h-11 rounded-full bg-gold/10 grid place-items-center text-gold shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                  <Icon className="w-5 h-5 stroke-[1.6]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy leading-tight">{label}</p>
                  <p className="text-xs text-charcoal/60 mt-0.5">{caption}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link to={ROUTES.dining} className="btn btn-primary">
              View Menus
            </Link>
            <Link
              to={ROUTES.dining}
              className="group btn btn-secondary"
            >
              Reserve Table
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
