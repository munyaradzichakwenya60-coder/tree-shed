import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import {
  Waves,
  Dumbbell,
  Sparkles,
  Compass,
  HandCoins,
  Presentation,
  UtensilsCrossed,
  Leaf,
} from 'lucide-react';
import { TREESHED_ASSETS } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';

const amenities = [
  { label: 'Garden pool & gazebo', Icon: Waves },
  { label: 'Gym & morning yoga', Icon: Dumbbell },
  { label: 'Massage & beauty', Icon: Sparkles },
  { label: 'Matobo & Vic Falls tours', Icon: Compass },
  { label: 'Airport transfers', Icon: HandCoins },
  { label: 'Conference facilities', Icon: Presentation, href: ROUTES.conferenceFacilities },
  { label: 'Restaurant & dining', Icon: UtensilsCrossed, href: ROUTES.dining },
  { label: 'Birding & forest walks', Icon: Leaf },
];

export default function AmenitiesSection() {
  const wrap = useReveal<HTMLElement>();
  const card = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn('relative w-full bg-cream pb-28 reveal', wrap.visible && 'is-visible')}
    >
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">
        <div className="relative min-h-[420px] lg:min-h-0 overflow-hidden group">
          <img
            src={TREESHED_ASSETS.amenities}
            alt="Garden pool at TreeShed with msasa trees and thatched gazebo"
            className="absolute inset-0 w-full h-full object-cover img-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-cream/20 lg:to-cream/60 pointer-events-none" />
          <div className="absolute top-8 left-8 lg:top-12 lg:left-12 flex flex-col gap-1 text-white">
            <span className="text-[10px] tracking-[0.3em] uppercase">3A Fife St</span>
            <span className="font-serif text-4xl italic">Bulawayo</span>
          </div>
        </div>

        <div className="relative lg:-ml-20 mt-0 lg:mt-16 lg:mb-16 mx-6 lg:mx-0 mr-0 lg:mr-20">
          <div
            ref={card.ref}
            className={cn(
              'relative bg-navy-600 h-full px-10 sm:px-14 py-14 sm:py-18 lg:py-20 overflow-hidden shadow-[0_40px_90px_-30px_rgba(46,125,50,0.55)] border border-gold/10 reveal reveal-delay-1',
              card.visible && 'is-visible'
            )}
          >
            <div
              className="pointer-events-none absolute inset-0 crest-pattern"
              style={{
                backgroundSize: '460px',
                backgroundPosition: 'left -90px top -40px',
                opacity: 0.12,
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[-120px] right-[-120px] w-[420px] h-[420px] rotate-12 crest-pattern"
              style={{ opacity: 0.08 }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-lg">
              <div className="flex items-center gap-4 mb-5">
                <span className="w-10 h-[1px] bg-gold" aria-hidden="true" />
                <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/70">
                  Lodge facilities
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6">
                Our <span className="italic text-gold">Amenities</span>
              </h2>
              <p className="text-white/85 text-[15px] leading-[1.85] mb-10 max-w-md">
                A garden pool you can actually use, a gazebo for afternoon drinks, a small but
                serious gym, and a concierge who knows every driver, guide and restaurant in
                Bulawayo worth recommending.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {amenities.map(({ label, Icon, href }, i) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 group"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <span className="w-10 h-10 rounded-full bg-white/10 grid place-items-center text-white shrink-0 group-hover:bg-gold group-hover:text-charcoal group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-[20px] h-[20px] stroke-[1.6]" />
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="text-white text-[14px] font-medium tracking-wide group-hover:text-gold transition-colors"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-white text-[14px] font-medium tracking-wide group-hover:text-gold transition-colors">
                        {label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
