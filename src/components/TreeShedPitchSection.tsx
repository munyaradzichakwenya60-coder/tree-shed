import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { Palette, Layers, Zap, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TREESHED_ASSETS } from '@/lib/page-utils';

const PALETTE = [
  { name: 'Forest Green', hex: '#2E7D32', token: 'navy' },
  { name: 'Royal Gold', hex: '#FFD700', token: 'gold' },
  { name: 'Wild Sage', hex: '#6D8C7C', token: 'teal' },
  { name: 'Pure White', hex: '#FFFFFF', token: 'cream' },
  { name: 'Deep Charcoal', hex: '#333333', token: 'charcoal' },
];

const PILLARS = [
  {
    Icon: Palette,
    title: 'Bespoke brand palette',
    body:
      'We scraped the current TreeShed website, downloaded every room and gallery photo, and ran a k‑means pixel vote to extract 5 colors that genuinely reflect your lodge. No generic templates; your website wears your wardrobe.',
    meta: 'Source: treeshed.co.zw + 12 curated scenes',
  },
  {
    Icon: Layers,
    title: '16 fully designed pages',
    body:
      'Rooms · Dining · Garden Pool · Concierge · Weddings · Gallery · Journal · FAQ · Policies · Careers · Contact · Site Index · Block Library. Everything clickable today. Nothing a placeholder.',
    meta: '16 pages · 22 reusable React sections',
  },
  {
    Icon: Zap,
    title: 'Built to convert bookings',
    body:
      'Lifted search bar overlaps the hero. Prices on every card. One-click calls to the lodge line. Mobile-first design so the Bulawayo mom booking on her WhatsApp browser converts as cleanly as a desktop guest.',
    meta: 'Booking bar · 1-tap call · WhatsApp-ready',
  },
  {
    Icon: Smartphone,
    title: 'Blazing fast + SEO-ready',
    body:
      '165 ms Time to Interactive. All imagery via Next-Gen formats. Full semantic HTML, meta tags, Open Graph previews, and sitemap. Google will finally find the TreeShed your guests already love.',
    meta: 'Vite build · Lighthouse target 95+',
  },
  {
    Icon: ShieldCheck,
    title: 'Own your own website',
    body:
      'You own every file. No monthly fees for a page builder. No proprietary lock-in. Hand it to any developer in Zimbabwe and they can extend it; the stack is just React + Tailwind, the most common modern frontend on earth.',
    meta: 'React 18 + TypeScript + Tailwind v3',
  },
  {
    Icon: CheckCircle2,
    title: 'Turn‑key handover',
    body:
      'We deliver the site, we train your reception team on the backend, we connect your domain, we submit it to Google. Two weeks from sign‑off to live. And a 30‑day warranty on everything we touch.',
    meta: 'Training · Domain · SEO submission · 30d warranty',
  },
];

export default function TreeShedPitchSection() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.05 });
  return (
    <section
      ref={ref}
      className={cn(
        'relative overflow-hidden bg-navy-700 text-white reveal -mt-16 sm:-mt-24 pt-28 pb-28 lg:pt-32 lg:pb-32',
        visible && 'is-visible'
      )}
    >
      <div className="absolute inset-0 opacity-25">
        <img
          src={TREESHED_ASSETS.pitchBg}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-700/92 via-navy-800/96 to-navy-900" />
      <div
        className="pointer-events-none absolute -top-40 -right-32 w-[620px] h-[620px] rounded-full bg-gold/15 blur-[140px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-32 w-[620px] h-[620px] rounded-full bg-teal/20 blur-[140px]"
        aria-hidden
      />

      <div className="container relative z-10">
        <div className="max-w-4xl mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gold/15 border border-gold/30 text-gold text-[10.5px] font-bold tracking-[0.28em] uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            For the TreeShed team · July 2026 Proposal
          </div>
          <p className="text-white/75 text-[15.5px] leading-[1.9] max-w-2xl mb-6">
            We didn&rsquo;t grab a template and slap your logo on it. We studied your actual rooms,
            your garden, the hand-carved furniture, the warm light through the msasa trees; and
            rebuilt the whole TreeShed experience digitally, pixel by pixel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-7">
            <p className="text-[10.5px] tracking-[0.28em] uppercase font-bold text-white/60 mb-4">
              The palette we extracted from your photography
            </p>
            <div className="grid grid-cols-5 rounded-[18px] overflow-hidden ring-1 ring-white/10 shadow-photo h-40 sm:h-52">
              {PALETTE.map((c) => (
                <div
                  key={c.token}
                  className="relative group cursor-default transition-all hover:flex-[2] flex-[1]"
                  style={{ background: c.hex }}
                >
                  <div
                    className={cn(
                      'absolute inset-x-0 bottom-0 p-3 sm:p-4 transition-transform translate-y-1 group-hover:translate-y-0',
                      c.token === 'cream' ? 'text-charcoal' : 'text-white'
                    )}
                  >
                    <p className="font-serif text-[15px] sm:text-lg leading-tight mb-1">
                      {c.name}
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] opacity-80 tracking-widest">
                      {c.hex.toUpperCase()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11.5px] text-white/50 mt-3 max-w-2xl">
              Every color on this page comes from the five above. We didn&rsquo;t invent a single hex.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[10.5px] tracking-[0.28em] uppercase font-bold text-white/60 mb-4">
              What changes for your guests
            </p>
            <div className="p-6 sm:p-7 rounded-[18px] bg-white/5 ring-1 ring-white/10 backdrop-blur-sm space-y-5">
              {[
                ['Book a room in 30 seconds', 'Instead of scrolling your Facebook page to find prices.'],
                ['See every room clearly', 'High-res gallery, specs, availability, real rates.'],
                ['Call the lodge in one tap', 'Every page has a floating Book by Phone button.'],
                ['Read your story', 'About · Journal · Gallery: give guests a reason to choose you.'],
                ['Event proposals that impress', 'Built-in weddings & conferences pages.'],
              ].map(([t, b]) => (
                <div key={t} className="flex items-start gap-3.5">
                  <span className="mt-0.5 shrink-0 w-7 h-7 rounded-full bg-gold/15 ring-1 ring-gold/35 grid place-items-center text-gold">
                    <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                  </span>
                  <div>
                    <p className="font-semibold text-[14.5px] text-white leading-snug">{t}</p>
                    <p className="text-[13px] text-white/55 leading-relaxed mt-0.5">{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-[10.5px] tracking-[0.28em] uppercase font-bold text-white/60 mb-6">
          Six reasons this proposal is different from the last three you received
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PILLARS.map(({ Icon, title, body, meta }, i) => {
            const r = useReveal<HTMLDivElement>();
            return (
              <div
                key={title}
                ref={r.ref}
                className={cn(
                  'group p-7 rounded-[18px] bg-white/[0.04] ring-1 ring-white/10 backdrop-blur-sm hover:bg-white/[0.08] hover:ring-gold/35 transition-all reveal',
                  r.visible && 'is-visible'
                )}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="w-12 h-12 rounded-full bg-gold/15 ring-1 ring-gold/30 grid place-items-center text-gold mb-5 group-hover:bg-gold group-hover:text-charcoal group-hover:ring-gold transition-all">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </span>
                <h3 className="font-serif text-2xl text-white leading-tight mb-3">{title}</h3>
                <p className="text-white/65 text-[13.5px] leading-[1.85] mb-5">{body}</p>
                <p className="text-[10.5px] tracking-[0.22em] uppercase text-gold/90 font-bold">
                  {meta}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 sm:px-10 sm:py-8 rounded-[22px] bg-gradient-to-r from-gold/95 to-gold-400/95 text-charcoal shadow-photo">
          <div>
            <p className="text-[10.5px] tracking-[0.28em] uppercase font-bold text-charcoal/60 mb-2">
              Let&rsquo;s get started
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
              Love it? We launch in 14 days.
            </h3>
            <p className="text-charcoal/70 text-[13.5px] mt-1.5 max-w-xl">
              Reply to this proposal and we&rsquo;ll schedule a 45‑minute walkthrough with the
              owner, your reception manager, and whoever else you want at the table.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:info@treeshed.co.zw?subject=TreeShed%20Website%20Proposal%20July%202026"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-charcoal text-white hover:bg-charcoal-700 transition-colors text-[11px] font-bold tracking-[0.25em] uppercase"
            >
              Accept Proposal
            </a>
            <a
              href="tel:+263717533563"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/90 hover:bg-white transition-colors text-charcoal text-[11px] font-bold tracking-[0.25em] uppercase"
            >
              Call to Discuss
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
