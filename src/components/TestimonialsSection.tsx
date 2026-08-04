import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { Quote, Star } from 'lucide-react';
import { TREESHED_ASSETS } from '@/lib/page-utils';

type Review = {
  name: string;
  country: string;
  avatarPrompt: string;
  title: string;
  body: string;
};

const REVIEWS: Review[] = [
  {
    name: 'Tariro M.',
    country: 'Harare · Zimbabwe',
    avatarPrompt: 'elegant zimbabwean woman 30s smiling portrait, warm afternoon window light, editorial',
    title: 'Our wedding weekend was perfect',
    body:
      'We had 28 family members stay for two nights around our wedding. The garden reception they set up under the msasa trees, with fairy lights and a buffet by the gazebo; our people still talk about it. Every staff member felt like family.',
  },
  {
    name: 'James R.',
    country: 'Cape Town · South Africa',
    avatarPrompt: 'business man smiling portrait 40s, navy blazer, warm editorial moody light',
    title: 'Far better than the chain hotels',
    body:
      'I work a Bulawayo run every month and used to stay at the big hotels on 8th. A partner recommended TreeShed and I haven&rsquo;t looked back. Quiet, clean, the breakfast is unreal, and the reception staff actually know who I am now.',
  },
  {
    name: 'Dr. Sarah K.',
    country: 'London · United Kingdom',
    avatarPrompt: 'professional woman doctor smiling portrait 50s, soft natural light, editorial calm',
    title: 'The perfect base for Matobo',
    body:
      'We came to Zimbabwe to visit the cave paintings and Great Zimbabwe. TreeShed was a warm, well-run haven to come back to at the end of dusty, hot days. The manager arranged our Matobo driver and everything ran like clockwork.',
  },
];

export default function TestimonialsSection() {
  const wrap = useReveal<HTMLElement>();
  const head = useReveal<HTMLDivElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn(
        'relative py-28 overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2F5339_0%,_#1F281F_70%)] text-white reveal',
        wrap.visible && 'is-visible'
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] crest-pattern-gold"
        style={{ backgroundSize: '900px', backgroundPosition: 'center top' }}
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
            <span className="eyebrow-label text-gold/90">Stories from our guests</span>
            <span className="w-10 h-[1px] bg-gold" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.1] mb-5">
            Words from <span className="italic text-gold">Kumalo</span>
          </h2>
          <p className="text-white/70 text-[15px] leading-[1.85] max-w-xl mx-auto">
            From quiet business nights in Bulawayo, to wedding weekends under the msasa canopy, to
            dusty safari days in the Matobos; every guest leaves with a private memory of TreeShed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REVIEWS.map((r, i) => {
            const cardRef = useReveal<HTMLDivElement>();
            return (
              <figure
                key={r.name}
                ref={cardRef.ref}
                className={cn(
                  'relative h-full rounded-sm bg-white/[0.04] backdrop-blur-sm border border-white/10 p-8 hover:border-gold/50 hover:bg-white/[0.07] transition-all duration-500 reveal',
                  cardRef.visible && 'is-visible'
                )}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <Quote className="w-10 h-10 text-gold/60 mb-5" strokeWidth={1.2} />
                <div className="flex gap-1 mb-4 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h3 className="font-serif text-xl mb-3">{r.title}</h3>
                <blockquote className="text-white/75 text-[14.5px] leading-[1.85] mb-8">
                  &ldquo;{r.body}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-4 pt-5 border-t border-white/10">
                  <img
                    src={TREESHED_ASSETS.avatars[i % TREESHED_ASSETS.avatars.length]}
                    alt={r.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-gold/30"
                  />
                  <div>
                    <p className="text-sm font-bold leading-tight">{r.name}</p>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-white/55 mt-0.5">
                      {r.country}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
