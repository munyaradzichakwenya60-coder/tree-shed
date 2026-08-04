import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { Link } from 'react-router-dom';
import { BREADCRUMBS, HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { ROUTES } from '@/lib/routes';
import { Calendar, ArrowRight } from 'lucide-react';

const POSTS = [
  {
    tag: 'Travel Guide',
    title: 'Exploring Matobo National Park: A 35-Minute Safari Day Trip from TreeShed',
    excerpt:
      'Beyond Bulawayo city, Matobo National Park offers ancient granite kopjes, UNESCO rock art, and wild rhino tracking. Here is our guest guide for a perfect day out.',
    date: 'July 14, 2026',
    prompt:
      'Matobo Hills granite kopjes landscape Bulawayo Zimbabwe, golden hour sunlight, acacia trees, travel editorial photography',
  },
  {
    tag: 'Lodge Story',
    title: 'From Dilapidated Site to Premier Lodge: The TreeShed Transformation Story',
    excerpt:
      'Founded by Elton Chivunga in 2020 and acquired in 2023, discover how three years of meticulous renovation created Bulawayo’s newest hospitality landmark.',
    date: 'June 28, 2026',
    prompt:
      'TreeShed guest lodge Bulawayo interior, warm walnut paneling, cream linen bed, morning sunlight, architectural digest',
  },
  {
    tag: 'Culture',
    title: 'A Guide to Bulawayo’s Heritage Architecture & Museums',
    excerpt:
      'Bulawayo is Zimbabwe’s cultural capital. Take a morning walk to visit the Natural History Museum, the Railway Museum, and historic wide tree-lined avenues.',
    date: 'May 02, 2026',
    prompt:
      'Bulawayo city street, historic colonial architecture, jacaranda trees, sunny morning light, Zimbabwean urban travel photography',
  },
  {
    tag: 'Facilities',
    title: 'Uninterrupted Comfort: Inside Our 24/7 Solar & Generator Power System',
    excerpt:
      'Load-shedding should never interrupt your stay or corporate conference. Here is how TreeShed guarantees round-the-clock power, Wi-Fi, and hot water.',
    date: 'April 10, 2026',
    prompt:
      'Modern eco friendly solar installation at boutique hotel in Zimbabwe, lush tropical garden surroundings, bright sunny day',
  },
  {
    tag: 'Events',
    title: 'Hosting Seamless Conferences & Corporate Events for Up to 120 Delegates',
    excerpt:
      'Why corporate teams and NGOs choose TreeShed for multi-day workshops: full AV setup, fast fiber Wi-Fi, and on-site dining on Fife Street.',
    date: 'March 21, 2026',
    prompt:
      'Corporate conference setup at boutique hotel, presentation screen, delegates seated, warm professional ambiance',
  },
  {
    tag: 'Dining',
    title: 'Garden Veranda Breakfasts: Starting Your Day in Bulawayo',
    excerpt:
      'Fresh fruit, warm pastries, Zimbabwean coffee, and made-to-order breakfasts under the msasa tree canopy.',
    date: 'February 15, 2026',
    prompt:
      'Fresh breakfast spread on hotel veranda table, tropical garden background, coffee, fresh fruit, warm morning light',
  },
];

export default function NewsPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Journal & stories"
          title="The TreeShed Journal."
          subtitle="Stories from the lodge, travel guides to Matobo Hills, and hospitality insights from Bulawayo."
          breadcrumb={BREADCRUMBS.news}
          imageSrc={TREESHED_ASSETS.news[0]}
        />
      }
    >
      <section className="container py-24">
        <SectionHeader
          eyebrow="Latest writing"
          title='Stories, letters, <span className="italic text-gold">family recipes.</span>'
          subtitle="Written by our concierge Elena, by our chef Matteo, and occasionally by our grandmother Eleni, in her 84th year."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) as 0 | 1 | 2}>
              {({ ref }) => (
                <article
                  ref={ref}
                  className="group bg-white border border-gold/10 rounded-sm overflow-hidden card-lift flex flex-col h-full"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={TREESHED_ASSETS.news[i % TREESHED_ASSETS.news.length]}
                      alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 bg-gold/95 text-white text-[10px] font-bold tracking-[0.22em] uppercase rounded-sm shadow-md">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-charcoal/55 mb-3">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      {p.date}
                    </div>
                    <h3 className="font-serif text-2xl text-navy leading-[1.2] mb-3 group-hover:text-gold transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-charcoal/65 text-[14px] leading-[1.8] mb-5 flex-1">
                      {p.excerpt}
                    </p>
                    <Link
                      to={ROUTES.news}
                      className="group/link inline-flex items-center gap-2 self-start text-[11px] tracking-[0.25em] uppercase font-bold text-navy hover:text-gold"
                    >
                      Read Story
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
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
