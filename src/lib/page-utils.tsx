import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import { ROUTES } from '@/lib/routes';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';

export function PageShell({
  children,
  navTone = 'white',
  hero,
}: {
  children: React.ReactNode;
  navTone?: 'white' | 'navy';
  hero?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream text-charcoal overflow-x-hidden">
      <Navbar tone={navTone} />
      <main>
        {hero}
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn('max-w-3xl mb-12', center ? 'mx-auto text-center' : '')}>
      <div className={cn('flex items-center gap-4 mb-5', center ? 'justify-center' : 'justify-start')}>
        <span className="w-10 h-[1px] bg-gold" />
        <span className="eyebrow-label text-navy/70">{eyebrow}</span>
        <span className={cn('w-10 h-[1px] bg-gold hidden sm:block', center ? '' : 'hidden')} />
      </div>
      <h2
        className="font-serif text-4xl sm:text-5xl text-navy leading-[1.08] mb-4"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p
          className={cn(
            'text-charcoal/70 text-[15px] leading-[1.85] max-w-2xl',
            center ? 'mx-auto' : ''
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Reveal<T extends HTMLElement = HTMLDivElement>({
  children,
  className,
  delay = 0,
}: {
  children: (props: { ref: React.Ref<any>; visible: boolean }) => React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal<T>();
  return (
    <div
      ref={ref as unknown as React.Ref<HTMLDivElement>}
      className={cn(
        'reveal',
        visible && 'is-visible',
        delay === 1 && 'reveal-delay-1',
        delay === 2 && 'reveal-delay-2',
        delay === 3 && 'reveal-delay-3',
        className
      )}
    >
      {children({ ref: ref as unknown as React.Ref<any>, visible })}
    </div>
  );
}

const IMAGE_POOL = [
  // Nature & forest
  'https://images.unsplash.com/photo-1511497584788-876760111969?w=1200&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80',
  'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=1200&q=80',
  // Luxury resort / pool
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
  // Hotel rooms
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80',
  'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80',
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
  // Spa & bathroom
  'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80',
  // Dining & food
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80',
  'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=1200&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
  // Lobby & lounge
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
  'https://images.unsplash.com/photo-1721329684856-1580ba82f860?w=1200&q=80',
  // Lodge exterior
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80',
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80',
  // Wedding
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=80',
  // Garden
  'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80',
  // Portraits
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=1200&q=80',
  'https://images.unsplash.com/photo-1479936341597-e77b6ca2ec9c?w=1200&q=80',
  // Extra rooms & decor
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
  'https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=1200&q=80',
];

function hashStr(s: string): number {
  let hash = 5381;
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) + hash) + s.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export const img = (prompt: string, _size = 'landscape_16_9'): string =>
  IMAGE_POOL[hashStr(prompt) % IMAGE_POOL.length];

const ASSET_BASE = import.meta.env.BASE_URL;

export const treeshedAsset = (file: string): string => `${ASSET_BASE}treeshed-images/${file}`;

export const TREESHED_ASSETS = {
  homeHero: `${ASSET_BASE}hero-bg.png`,
  homeFeature: treeshedAsset('home/treeshed-bnb-bulawayo-accomodation-testimony.png'),
  aboutStory: treeshedAsset('about/friendly-and-welcoming-1.jpg'),
  conferenceHero: treeshedAsset('gallery/dscf4934.jpg'),
  newsletterBackdrop: treeshedAsset('news/treeshed-guest-house-bulawayo4.png'),
  welcome: [
    treeshedAsset('media-library/dscf4719.png'),
    treeshedAsset('media-library/dscf4702.jpg'),
  ],
  amenities: treeshedAsset('media-library/roomsweb1.png'),
  dining: [
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo9.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo4.png'),
  ],
  roomsHero: treeshedAsset('rooms/roomsweb1.png'),
  roomCards: [
    treeshedAsset('rooms/treeshed-15.jpg'),
    treeshedAsset('rooms/treeshed-35.jpg'),
    treeshedAsset('rooms/treeshed-46.jpg'),
    treeshedAsset('rooms/treeshed-93.jpg'),
    treeshedAsset('rooms/dscf4923.jpg'),
    treeshedAsset('rooms/treeshed-guest-lodge-accomodation-bulawayo2-3.png'),
  ],
  galleryHero: treeshedAsset('gallery/treeshed-68.jpg'),
  galleryTiles: [
    treeshedAsset('gallery/treeshed-68.jpg'),
    treeshedAsset('gallery/dscf4934.jpg'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo13.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo21.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo3.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo4.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo5.png'),
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo9.png'),
    treeshedAsset('gallery/481237491-949920070604698-50507507702956125-n.jpg'),
    treeshedAsset('gallery/481772085-949322490664456-3887318133983531053-n.jpg'),
  ],
  // Footer & pitch background
  footerBg: treeshedAsset('media-library/img-8004.jpg'),
  pitchBg: treeshedAsset('media-library/img-8000.jpg'),
  // Spa / garden pool page
  spaPool: treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo3.png'),
  spaGarden: treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo4.png'),
  // News article thumbnails
  news: [
    treeshedAsset('media-library/img-7942.jpg'),       // Matobo safari article
    treeshedAsset('media-library/friendly-and-welcoming.jpg'), // Lodge transformation story
    treeshedAsset('media-library/img-8012.jpg'),       // Heritage architecture
    treeshedAsset('media-library/img-7984.jpg'),       // Solar power system
    treeshedAsset('gallery/dscf4934.jpg'),             // Conference events
    treeshedAsset('media-library/img-7951.jpg'),       // Garden veranda breakfasts
  ],
  // Experience tour thumbnails
  experiences: [
    treeshedAsset('media-library/img-7980.jpg'),       // Matobo Hills day safari
    treeshedAsset('media-library/img-7983.jpg'),       // Khami Ruins tour
    treeshedAsset('media-library/img-8013.jpg'),       // Railway & museum tour
    treeshedAsset('media-library/img-7954.jpg'),       // City walk
  ],
  // Careers role thumbnails
  careers: [
    treeshedAsset('media-library/img-7990.jpg'),       // Reception/concierge
    treeshedAsset('media-library/img-7993.jpg'),       // Chef de cuisine
    treeshedAsset('media-library/daily-housekeeping-clean.jpg'), // Housekeeping
    treeshedAsset('media-library/img-7992.jpg'),       // Event coordinator
  ],
  // Testimonial reviewer avatars
  avatars: [
    treeshedAsset('media-library/226361416-6033689973369200-9026640701895913716-n.jpg'),
    treeshedAsset('media-library/879b718c-4d3f-45cd-984b-aa551586e73e.jpg'),
    treeshedAsset('media-library/beab3a6c-d848-432c-8914-7ca872f7a99d.jpg'),
  ],
  // Welcome section small avatars
  welcomeAvatars: [
    treeshedAsset('media-library/family-2.png'),
    treeshedAsset('media-library/treeshed-l-guest-house-1.png'),
    treeshedAsset('media-library/treeshed-l-guest-house.png'),
    treeshedAsset('media-library/872e8e87-76ec-4412-a9f9-c440f39d2571.webp'),
  ],
  // Contact page map / location image
  contactMap: treeshedAsset('contact/treeshed.png'),
  // Blocks page: diverse preview images
  blockPreviews: [
    treeshedAsset('media-library/clean-city-lodge.jpg'),           // Heritage Hero
    treeshedAsset('media-library/img-7998.jpg'),                   // Booking Bar
    treeshedAsset('media-library/dscf4719.png'),                   // Welcome Collage
    treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo.png'), // Facilities
    treeshedAsset('rooms/treeshed-35.jpg'),                        // Room Card Grid
    treeshedAsset('gallery/treeshed-guest-lodge-bed-and-breakfast-accomodation-bulawayo9.png'), // Dining
    treeshedAsset('media-library/friendly-and-welcoming.jpg'),     // Testimonials
    treeshedAsset('gallery/treeshed-68.jpg'),                      // Gallery
    treeshedAsset('news/treeshed-guest-house-bulawayo4.png'),      // Stats+Newsletter
    treeshedAsset('media-library/img-8004.jpg'),                   // Footer
    treeshedAsset('about/friendly-and-welcoming-1.jpg'),           // Page Hero
    treeshedAsset('rooms/treeshed-46.jpg'),                        // Room Cards Alt
    treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo-1.png'), // Contact
    treeshedAsset('media-library/img-7999.jpg'),                   // Policies
    treeshedAsset('media-library/img-7980.jpg'),                   // Experiences
    treeshedAsset('media-library/img-7990.jpg'),                   // Careers
  ],
  // Additional lodge detail images
  lodgeExterior: `${ASSET_BASE}hero-bg.png`,
  lodgeInterior: treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo-2.png'),
  lodgeLobby: treeshedAsset('media-library/treeshed-guest-lodge-accomodation-bulawayo-1.png'),
  lodgeDetail: treeshedAsset('media-library/index.jpg'),
};

export const HERO_PROMPTS = {
  about:
    'TreeShed guest lodge Bulawayo Zimbabwe, msasa tree canopy, warm morning light, teak furniture, garden courtyard, editorial travel photography',
  dining:
    'TreeShed lodge breakfast room veranda, fresh fruit, pastries, coffee, morning sun, tropical garden view, editorial restaurant photography',
  spa:
    'TreeShed lodge garden pool and thatched gazebo, lush msasa trees, lounge chairs, afternoon golden light, wellness photography',
  weddings:
    'TreeShed lodge garden wedding ceremony setup, thatched gazebo, floral arch, lush msasa trees, warm afternoon light, editorial wedding photography',
  experiences:
    'Matobo Hills granite rocks Bulawayo Zimbabwe, ancient rock art, acacia trees, safari day trip, travel editorial photography',
  news:
    'Journalist notebook on teak wood table at guest lodge, warm morning light, coffee cup, editorial flat lay',
  gallery:
    'Collage moodboard of TreeShed guest lodge photography, garden, rooms, pool, breakfast, warm African tones, flat lay editorial',
  policies:
    'Brass bell on wooden lodge reception desk, leather guest book, fountain pen, warm morning light, boutique aesthetic',
  faq:
    'TreeShed lodge reception area, boutique interior, potted tropical plants, warm lighting, editorial photography',
  careers:
    'TreeShed lodge team portrait in tropical garden courtyard, concierge, chef, housekeeper, natural light, warm group photography',
  blocks:
    'TreeShed guest lodge Bulawayo dusk aerial exterior, glowing windows, thatched gazebo, msasa trees, dark sky',
  pages:
    'TreeShed guest lodge courtyard, msasa canopy, wooden doors, boutique African lodge, travel editorial',
};

export const BREADCRUMBS = {
  about: [
    { label: 'Home', href: ROUTES.home },
    { label: 'About', href: ROUTES.about },
  ],
  dining: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Dining', href: ROUTES.dining },
  ],
  conferenceFacilities: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Conference Facilities', href: ROUTES.conferenceFacilities },
  ],
  spa: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Spa & Wellness', href: ROUTES.spa },
  ],
  weddings: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Weddings & Events', href: ROUTES.weddings },
  ],
  experiences: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Experiences', href: ROUTES.experiences },
  ],
  news: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Journal', href: ROUTES.news },
  ],
  gallery: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Gallery', href: ROUTES.gallery },
  ],
  contact: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Contact', href: ROUTES.contact },
  ],
  policies: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Policies', href: ROUTES.policies },
  ],
  faq: [
    { label: 'Home', href: ROUTES.home },
    { label: 'FAQ', href: ROUTES.faq },
  ],
  careers: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Careers', href: ROUTES.careers },
  ],
};
