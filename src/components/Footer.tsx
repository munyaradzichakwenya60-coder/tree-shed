import { Instagram, Facebook, Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/lib/routes';
import { TREESHED_ASSETS } from '@/lib/page-utils';

const COLS = [
  {
    title: 'Explore',
    links: [
      { label: 'About TreeShed', href: ROUTES.about },
      { label: 'Rooms & Rates', href: ROUTES.rooms },
      { label: 'Restaurant & Dining', href: ROUTES.dining },
      { label: 'Garden Pool & Bar', href: ROUTES.spa },
      { label: 'Local Tours & Activities', href: ROUTES.experiences },
      { label: 'Conference Facilities', href: ROUTES.conferenceFacilities },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact & Reservations', href: ROUTES.contact },
      { label: 'Guest Policies', href: ROUTES.policies },
      { label: 'FAQ', href: ROUTES.faq },
      { label: 'Accessibility', href: ROUTES.policies + '#access' },
      { label: 'Careers', href: ROUTES.careers },
      { label: 'Weddings & Private Events', href: ROUTES.weddings },
      { label: 'News & Journal', href: ROUTES.news },
    ],
  },
];



export default function Footer() {
  return (
    <footer className="relative text-white overflow-hidden bg-navy-800">
      <div className="absolute inset-0 opacity-40">
        <img src={TREESHED_ASSETS.footerBg} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-800/95 via-navy-900/97 to-[#0c2014]" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[820px] opacity-[0.08] crest-pattern-gold"
        aria-hidden
      />

      <div className="container relative z-10 pt-24 pb-10 px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          <div className="lg:col-span-4">
            <Link to={ROUTES.home} className="flex items-center gap-3 mb-7">
              <div className="w-12 h-12 rounded-full border border-gold/60 flex items-center justify-center p-1.5">
                <svg viewBox="0 0 1000 820" fill="none" className="w-full h-full text-gold" aria-hidden="true">
                  <g fill="currentColor">
                    <path d="M120 360 C108 340 110 322 122 308 C116 292 120 274 134 262 C130 242 144 226 166 222 C172 202 194 190 214 196 C228 178 256 172 278 182 C300 164 332 166 354 186 C368 170 392 164 412 172 C432 152 464 150 488 166 C504 148 536 144 560 158 C584 144 618 148 638 168 C658 156 688 160 706 180 C728 170 754 182 766 204 C790 198 812 214 818 238 C842 242 858 266 854 290 C878 298 890 324 880 350 C898 362 900 388 884 408 C890 426 880 448 858 456 C856 474 836 488 816 484 C810 498 790 506 774 498 C760 508 738 504 726 490 L510 490 L540 440 L400 650 L370 650 L440 540 L290 540 C282 512 274 484 266 458 C268 444 266 430 256 420 L252 418 C260 402 256 384 244 374 C246 360 240 344 226 336 L212 332 L212 310 C210 296 200 286 186 284 C180 272 166 264 154 268 C138 264 126 276 124 294 C110 296 100 306 96 320 C78 324 70 338 68 356 C52 362 46 380 48 396 C30 406 26 428 36 446 Z"/>
                  </g>
                  <g fill="#FFFFFF">
                    <path d="M332 286 Q296 256 272 222 L252 192 L234 192 L258 234 Q292 284 348 332 L352 334 L364 320 Q332 302 332 286 Z"/>
                    <path d="M760 278 L734 252 Q706 226 678 214 L660 208 L660 220 L688 238 Q720 256 754 282 L760 286 L768 278 Z"/>
                  </g>
                  <path d="M520 420 L400 610 L640 610 L520 420 Z M440 490 Q460 476 482 476 Q504 476 524 490 L524 560 L440 560 L440 490 Z M458 484 Q472 472 496 472 L496 508 L458 508 Z M500 484 L500 508 L540 508 L540 484 Q526 472 500 472 Z M458 520 L420 520 Q434 560 458 564 Z M500 520 L538 520 Q524 560 500 564 Z" fill="#FFFFFF"/>
                  <circle cx="500" cy="80" r="22" fill="#FFD700"/>
                </svg>
              </div>
              <span className="font-serif text-3xl font-semibold tracking-[0.04em] uppercase">TREE <span className="text-gold">SHED</span></span>
            </Link>
            <p className="text-white/65 text-sm leading-[1.85] max-w-xs sm:max-w-[320px] mb-7">
              A quiet, family-run guest lodge tucked between Bulawayo&rsquo;s msasa canopies.
              Hand-carved teak beds, garden breakfasts, and a serene pool.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', url: 'https://instagram.com/treeshedlodge' },
                { Icon: Facebook, label: 'Facebook', url: 'https://facebook.com/treeshedlodge' },
                { label: 'Pinterest', url: 'https://pinterest.com/treeshedlodge' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 grid place-items-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-gold hover:bg-gold/15 transition-all"
                >
                  {s.Icon ? (
                    <s.Icon className="w-4 h-4" />
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a10 10 0 0 0-3.5 19.37c-.1-.84-.18-2.15.04-3.08l1.47-6.2s-.37-.74-.37-1.82c0-1.71 1-2.98 2.23-2.98 1.05 0 1.56.79 1.56 1.74 0 1.06-.67 2.64-1.02 4.1-.29 1.22.61 2.22 1.81 2.22 2.18 0 3.85-2.3 3.85-5.61 0-2.93-2.1-4.98-5.12-4.98-3.49 0-5.54 2.62-5.54 5.33 0 1.06.41 2.19.92 2.81.1.12.12.22.09.34l-.35 1.41c-.06.24-.19.29-.43.17-1.62-.75-2.63-3.11-2.63-5 0-4.08 2.96-7.83 8.55-7.83 4.49 0 7.98 3.2 7.98 7.47 0 4.46-2.82 8.06-6.74 8.06-1.32 0-2.55-.69-2.97-1.5l-.81 3.09c-.3 1.15-1.11 2.58-1.65 3.46A10 10 0 1 0 12 2z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col, idx) => (
            <div
              key={col.title}
              className={idx === 0 ? 'lg:col-span-2' : 'lg:col-span-3 lg:justify-self-center'}
            >
              <h4 className="text-[11px] tracking-[0.28em] uppercase font-bold text-gold mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-white/65 text-sm hover:text-gold hover:translate-x-0.5 inline-block transition-all"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3 lg:justify-self-end text-left">
            <h4 className="text-[11px] tracking-[0.28em] uppercase font-bold text-gold mb-6">
              Reach the lodge
            </h4>
            <ul className="space-y-4 mb-7">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-white/70 leading-relaxed">
                  3A Fife Street (Airport Rd)<br /> Bulawayo · Zimbabwe
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+263717533563" className="text-sm text-white/70 hover:text-gold transition-colors">
                  +263 71 753 3563
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:info@treeshed.co.zw" className="text-sm text-white/70 hover:text-gold transition-colors">
                  info@treeshed.co.zw
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span className="text-sm text-white/70">Reception · 24 hours · 7 days</span>
              </li>
            </ul>
            <a
              href="tel:+263717533563"
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-gold/60 text-gold hover:bg-gold hover:text-charcoal transition-all text-xs font-bold tracking-[0.25em] uppercase"
            >
              Book by Phone
              <span className="w-7 h-7 rounded-full bg-gold text-charcoal group-hover:bg-charcoal group-hover:text-gold grid place-items-center transition-colors">
                <Phone className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-xs text-white/50 tracking-wide">
            © {new Date().getFullYear()} TreeShed Guest Lodge Bulawayo · All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/55">
                        <Link to={ROUTES.policies} className="hover:text-gold transition-colors">Privacy Policy</Link>
            <span className="w-1 h-1 rounded-full bg-white/25" />
            <Link to={ROUTES.policies} className="hover:text-gold transition-colors">Terms of Service</Link>
            <span className="w-1 h-1 rounded-full bg-white/25" />
            <Link to={ROUTES.policies} className="hover:text-gold transition-colors">Cookie Settings</Link>
            <span className="w-1 h-1 rounded-full bg-white/25" />
            <Link to={ROUTES.pages} className="hover:text-gold transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
