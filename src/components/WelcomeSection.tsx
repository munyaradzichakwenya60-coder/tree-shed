import useReveal from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { TREESHED_ASSETS, img } from '@/lib/page-utils';

export default function WelcomeSection() {
  const wrap = useReveal<HTMLElement>();
  const left = useReveal<HTMLDivElement>();
  const right = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn('relative py-28 lg:py-36 bg-cream overflow-hidden reveal', wrap.visible && 'is-visible')}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] crest-pattern-gold"
        style={{ backgroundPosition: '32% -4%', backgroundSize: '780px' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-200px] top-10 opacity-[0.05] crest-pattern-gold rotate-180"
        style={{ backgroundSize: '520px' }}
        aria-hidden="true"
      />

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div
          ref={left.ref}
          className={cn('relative h-[540px] max-lg:h-[460px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[36rem] reveal', left.visible && 'is-visible')}
        >
          <div className="absolute top-0 left-0 w-[62%] h-[70%] rounded-sm overflow-hidden shadow-photo group">
            <img
              src={TREESHED_ASSETS.welcome[0]}
              alt="Aerial view of TreeShed garden pool with msasa trees"
              className="absolute inset-0 w-full h-full object-cover img-zoom"
            />
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur text-[10px] tracking-[0.22em] uppercase text-navy font-bold rounded-sm">
              3A Fife St
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-[58%] h-[60%] rounded-sm overflow-hidden shadow-photo border-[6px] border-cream group">
            <img
              src={TREESHED_ASSETS.welcome[1]}
              alt="TreeShed veranda lounge overlooking the msasa forest at golden hour"
              className="absolute inset-0 w-full h-full object-cover img-zoom"
            />
          </div>
          <div className="absolute left-[58%] top-[65%] w-28 h-[1px] bg-gold" aria-hidden="true" />
          <div className="absolute left-[calc(58%+7rem)] top-[calc(65%-10px)] w-5 h-5 rounded-full border border-gold grid place-items-center">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
          </div>
        </div>

        <div
          ref={right.ref}
          className={cn('max-lg:px-2 reveal reveal-delay-1', right.visible && 'is-visible')}
        >
          <div className="eyebrow">
            <span className="w-12 h-[1px] bg-gold" aria-hidden="true" />
            <span className="eyebrow-label text-navy/70">
              A quiet house in the msasa trees
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] text-navy leading-[1.05] mb-8">
            Welcome to <span className="italic text-gold">TreeShed</span> Guest Lodge
          </h2>

          <div className="space-y-5 text-charcoal/75 text-[15px] leading-[1.85] max-w-lg">
            <p>
              TreeShed is the right choice for visitors who want something quieter than a hotel
              chain and warmer than a self-catering flat. A small, well-loved Bulawayo lodge, tucked
              between mature msasa trees on 3A Fife Street along Airport Road.
            </p>
            <p>
              Our rooms are spread across the main house and garden cottages. Every door opens onto
              a garden view. Wake up to the Hadeda&rsquo;s call, walk to breakfast on the veranda,
              and come back to linen sheets after a long day in Matobo or the city.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <Link to="/about" className="btn btn-primary">
              Read Our Story
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {TREESHED_ASSETS.welcomeAvatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="TreeShed Guest"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-cream"
                  />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-gold">
                  {'★★★★★'.split('').map((s, i) => (
                    <span key={i} className="text-[13px]">{s}</span>
                  ))}
                </div>
                <p className="text-xs text-charcoal/60 leading-tight mt-0.5">
                  <span className="font-bold text-navy">4.8 / 5.0</span> · Google &amp; Booking.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
