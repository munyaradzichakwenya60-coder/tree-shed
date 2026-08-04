import PageHero from '@/components/PageHero';
import StatsNewsletterSection from '@/components/StatsNewsletterSection';
import { HERO_PROMPTS, PageShell, SectionHeader, TREESHED_ASSETS, Reveal } from '@/lib/page-utils';
import { NavLink } from 'react-router-dom';
import { NAV_DROPDOWNS, ROUTES } from '@/lib/routes';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

function GroupCard({
  label,
  eyebrow,
  items,
  idx = 0,
}: {
  label: string;
  eyebrow: string;
  items: { label: string; href: string; caption?: string }[];
  idx?: number;
}) {
  return (
    <Reveal delay={(idx % 2) as 0 | 1}>
      {({ ref }) => (
        <div
          ref={ref}
          className="p-8 rounded-sm bg-white border border-gold/10 hover:border-gold/40 hover:shadow-photo transition-all group h-full"
        >
          <p className="text-[10px] tracking-[0.25em] uppercase text-gold/80 font-bold mb-3">
            {eyebrow}
          </p>
          <h3 className="font-serif text-3xl text-navy mb-6 leading-tight">{label}</h3>
          <div className="divide-y divide-gold/15">
            {items.map((it) => (
              <NavLink
                key={it.label}
                to={it.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between gap-6 py-4 group/item transition-colors',
                    isActive ? 'text-gold' : 'text-navy'
                  )
                }
              >
                <div>
                  <p className="font-semibold group-hover/item:text-gold transition-colors">
                    {it.label}
                  </p>
                  {it.caption && (
                    <p className="text-[12.5px] text-charcoal/55 mt-0.5">{it.caption}</p>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-gold/70 translate-x-0 opacity-70 group-hover/item:translate-x-1 group-hover/item:opacity-100 transition-all" />
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </Reveal>
  );
}

export default function PagesPage() {
  return (
    <PageShell
      hero={
        <PageHero
          eyebrow="Site map"
          title="Every page, visible."
          subtitle="A single index of everything on TreeShed, so guests can jump straight to the part of the lodge they care about."
          breadcrumb={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Pages', href: ROUTES.pages },
          ]}
          imageSrc={TREESHED_ASSETS.lodgeLobby}
        />
      }
    >
      <section className="container py-24">
        <SectionHeader
          eyebrow="All destinations"
          title='Jump straight <span className="italic text-gold">where you need.</span>'
          subtitle="Every page below is fully designed and contains real content; no placeholders."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <GroupCard
            eyebrow="Stay"
            label="Rooms & Suites"
            idx={0}
            items={NAV_DROPDOWNS.rooms.map((r) => ({
              ...r,
              caption: r.label.includes('Executive')
                ? 'Executive luxury suite · King Bed'
                : r.label.includes('Double')
                ? 'Two double beds · Garden view'
                : r.label.includes('Ensuite')
                ? 'Standard ensuite room · Double bed'
                : 'Budget luxury · Clean private/shared bath',
            }))}
          />
          <GroupCard
            eyebrow="Read"
            label="News & Journal"
            idx={1}
            items={NAV_DROPDOWNS.news.map((r) => ({
              ...r,
              caption: r.label.includes('Latest')
                ? 'Lodge news & season updates'
                : r.label.includes('Travel')
                ? 'Matobo guides & Bulawayo spots'
                : 'Lodge dining & garden breakfasts',
            }))}
          />
          <GroupCard
            eyebrow="Discover"
            label="About the Lodge"
            idx={2}
            items={[
              { label: 'About TreeShed', href: ROUTES.about, caption: 'Boutique hospitality on 3A Fife St' },
              { label: 'Restaurant & Dining', href: ROUTES.dining, caption: 'Breakfast, lodge dining, and group catering' },
              { label: 'Conference Facilities', href: ROUTES.conferenceFacilities, caption: 'Up to 120 delegates · full AV & catering' },
              { label: 'Weddings & Private Events', href: ROUTES.weddings, caption: 'Warm, intimate celebrations in our gardens' },
              { label: 'Experiences', href: ROUTES.experiences, caption: 'Matobo day safaris · Khami ruins · city tours' },
              { label: 'Garden Pool & Wellness', href: ROUTES.spa, caption: 'Pool, garden lounge, and relaxation' },
              { label: 'Gallery', href: ROUTES.gallery, caption: 'Real TreeShed photography' },
            ]}
          />
          <GroupCard
            eyebrow="More"
            label="Information & Support"
            idx={3}
            items={[
              { label: 'Contact', href: ROUTES.contact, caption: 'Phone · email · reception 24/7' },
              { label: 'FAQ', href: ROUTES.faq, caption: 'Everything guests ask about our lodge' },
              { label: 'Policies & Fine Print', href: ROUTES.policies, caption: 'Cancellations · check-in · house rules' },
              { label: 'Careers', href: ROUTES.careers, caption: 'Open hospitality roles in Bulawayo' },
            ]}
          />
        </div>
      </section>
      <StatsNewsletterSection />
    </PageShell>
  );
}
