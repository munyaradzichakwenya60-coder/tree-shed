import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/lib/routes';
import { ArrowRight } from 'lucide-react';
import RoomsSection from '@/components/RoomsSection';
import TestimonialsSection from '@/components/TestimonialsSection';

const BLOCKS = [
  {
    name: 'Heritage Hero',
    caption: 'Large editorial heading, crest watermark, dual CTAs, carousel thumbnails.',
    preview:
      'Santorini caldera dusk, infinity pool edge, warm golden window lights, cinematic ultra wide, dark indigo sky, luxury resort National Geographic',
    href: ROUTES.home,
  },
  {
    name: 'Lifted Booking Bar',
    caption: 'Overlapping search bar with teal button, gold focus rings, 5 columns.',
    preview:
      'Luxury hotel booking interface mockup on marble desk, gold details, calendar and search, editorial flat lay warm light',
    href: ROUTES.rooms,
  },
  {
    name: 'Welcome Collage',
    caption: 'Two overlapping photos, dual-crest cream background, reviews block.',
    preview:
      'Aerial drone Santorini whitewashed hotel with pool terrace, turquoise Aegean, travel editorial, cinematic',
    href: ROUTES.about,
  },
  {
    name: 'Facilities Card',
    caption: 'Teal panel with dual crest, 8 amenities, badge + cliffside photo.',
    preview:
      'Luxury hotel infinity pool on cliff edge, lounge chairs with ocean view, warm afternoon light, Architectural Digest',
    href: ROUTES.spa,
  },
  {
    name: 'Room Card Grid',
    caption: 'Three-column premium room cards with tags, specs, prices & lift hover.',
    preview:
      'Ultra luxury hotel bedroom suite interior, king bed with linen, handwoven rug, caldera sea view windows, natural golden light',
    href: ROUTES.rooms,
  },
  {
    name: 'Dining Reverse Collage',
    caption: 'Dual image, restaurant + plating, 4 highlight cards, floating badge.',
    preview:
      'Luxury hotel restaurant interior at dusk, marble tables, gold chairs, candlelight, open arch caldera view, cinematic',
    href: ROUTES.dining,
  },
  {
    name: 'Radial Testimonials',
    caption: 'Navy radial, giant crest watermark, 3 review cards with quote icons.',
    preview:
      'Three luxury editorial portraits, diverse hotel guests smiling, warm soft light, boutique hospitality advertising',
    href: ROUTES.about,
  },
  {
    name: 'Asymmetric Gallery',
    caption: '4-column mosaic of 6 varying tiles, hover zoom + caption pills.',
    preview:
      'Collage moodboard of luxury travel photography arranged on wood table, warm Mediterranean tones, editorial',
    href: ROUTES.gallery,
  },
  {
    name: 'Stats + Newsletter',
    caption: 'Four stat tiles + gradient navy→teal email card with floating send button.',
    preview:
      'Luxury hotel concierge writing in leather notebook on marble desk, fountain pen, potted orchid, warm morning light',
    href: ROUTES.home,
  },
  {
    name: 'Dusk Photo Footer',
    caption: 'Caldera photo background, 4 columns, gold Book by Phone button, crest logo.',
    preview:
      'Santorini caldera at dusk, hotel suites with warm glowing windows, infinity pool, cinematic ultra wide, dark sky',
    href: ROUTES.home,
  },
  {
    name: 'Page Hero with Breadcrumbs',
    caption: 'Breadcrumbs, eyebrow, serif title, subtitle, decorative crest corners.',
    preview:
      'Whitewashed hotel terrace sunrise, breakfast linen table, figs, warm golden morning light, Mediterranean',
    href: ROUTES.pages,
  },
  {
    name: 'Alternating Room Cards',
    caption: 'Rovero-inspired alternating image/text room listing with LOAD MORE button.',
    preview:
      'Luxury modern hotel room, king bed, gold accents, floor to ceiling window ocean view, natural golden hour light',
    href: ROUTES.rooms,
  },
  {
    name: 'Contact Info Cards + Map',
    caption: '4 info cards, 5-field form with gold submit, full-width satellite map.',
    preview:
      'Santorini satellite aerial map with hotel pin drop, white blue Cycladic architecture, travel editorial',
    href: ROUTES.contact,
  },
  {
    name: 'Policies + FAQ Accordion',
    caption: 'Four policy cards + smooth-animated FAQ accordion with rotating icon.',
    preview:
      'Antique brass concierge bell, fountain pen on leather desk, boutique luxury reception, warm editorial light',
    href: ROUTES.policies,
  },
  {
    name: 'Experiences Journal Cards',
    caption: 'Two-col alternating image+text cards, meta pill and booking CTA.',
    preview:
      'Luxury wooden catamaran sailing turquoise Aegean, Santorini cliffs, happy guests on deck, golden hour',
    href: ROUTES.experiences,
  },
  {
    name: 'Careers + Values Grid',
    caption: 'Six-tile value grid + four alternating open-role cards, prompt emails.',
    preview:
      'Hotel team portrait in courtyard of whitewashed Cycladic building, diverse staff, natural light, warm editorial',
    href: ROUTES.careers,
  },
];

export default function BlocksPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Library"
          title="Section blocks."
          subtitle="Every composable section in the TreeShed design system, on one page for reference and reuse."
          breadcrumb={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Blocks', href: ROUTES.blocks },
          ]}
          imageSrc={TREESHED_ASSETS.blockPreviews[0]}
          size="lg"
        />
      }
    >
      <section className="container py-20">
        <SectionHeader
          eyebrow={`${BLOCKS.length} reusable sections`}
          title='Compose a page <span className="italic text-gold">in minutes.</span>'
          subtitle="Every block below is an existing React component. Click to visit a live page that uses it."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.name} delay={(i % 3) as 0 | 1 | 2}>
              {({ ref, visible }) => (
                <div ref={ref as React.Ref<HTMLDivElement>} className="h-full">
                  <NavLink
                    to={b.href}
                    className="group bg-white rounded-sm overflow-hidden border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all card-lift flex flex-col h-full"
                  >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={TREESHED_ASSETS.blockPreviews[i % TREESHED_ASSETS.blockPreviews.length]}
                      alt={b.name}
                      className="absolute inset-0 w-full h-full object-cover img-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute left-4 bottom-4 text-white font-serif text-xl leading-tight max-w-[85%]">
                      {b.name}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-charcoal/70 text-[13.5px] leading-[1.75]">{b.caption}</p>
                    <span className="inline-flex items-center gap-2 self-start text-[11px] tracking-[0.25em] uppercase font-bold text-navy group-hover:text-gold transition-colors">
                      Preview on page
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </NavLink>
              </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <RoomsSection />
      <TestimonialsSection />
      <StatsNewsletterSection />
    </PageShell>
  );
}
