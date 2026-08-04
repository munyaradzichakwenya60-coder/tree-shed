import { ChevronDown, Instagram, Facebook } from 'lucide-react';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { NAV_DROPDOWNS, ROUTES } from '@/lib/routes';
import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';

const menuItems = [
  { label: 'Rooms & Suites', key: 'rooms' as const, href: ROUTES.rooms },
  { label: 'News', key: 'news' as const, href: ROUTES.news },
  { label: 'Pages', key: 'pages' as const, href: ROUTES.pages },
  { label: 'Blocks', key: 'blocks' as const, href: ROUTES.blocks },
];

function CrestLogo({ tone = 'white' }: { tone?: 'white' | 'navy' }) {
  const ringColor =
    tone === 'white' ? 'border-white/80 group-hover:border-[#FFD700]' : 'border-navy/30 group-hover:border-[#FFD700]';
  const mainFill = tone === 'white' ? 'currentColor' : '#2E7D32';
  const markColor = tone === 'white' ? 'text-white group-hover:text-[#FFD700]' : 'text-emerald-700 group-hover:text-[#FFD700]';
  return (
    <Link to={ROUTES.home} className="flex items-center gap-3 group">
      <div
        className={cn(
          'w-11 h-11 rounded-full border flex items-center justify-center backdrop-blur-sm transition-colors p-1.5',
          ringColor
        )}
      >
        <svg viewBox="0 0 1000 820" fill="none" className={cn('w-full h-full transition-colors', markColor)} aria-hidden>
          <g fill={tone === 'white' ? 'currentColor' : mainFill}>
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
      <div className="leading-none">
        <span
          className={cn(
            'font-serif text-2xl font-semibold tracking-[0.04em] transition-colors uppercase',
            tone === 'white' ? 'text-white group-hover:text-[#FFD700]' : 'text-navy group-hover:text-[#FFD700]'
          )}
        >
          TREE <span className="font-semibold">SHED</span>
        </span>
      </div>
    </Link>
  );
}

export default function Navbar({ tone = 'white' }: { tone?: 'white' | 'navy' }) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0 });
  const [openMobile, setOpenMobile] = useState(false);
  const txt =
    tone === 'white' ? 'text-white/90 hover:text-[#FFD700]' : 'text-navy hover:text-[#FFD700]';
  const divider = tone === 'white' ? 'border-white/20' : 'border-navy/15';

  return (
    <header
      ref={ref}
      className={cn(
        'absolute top-0 left-0 right-0 z-40 reveal',
        visible && 'is-visible'
      )}
    >
      {tone === 'white' && (
        <div className="absolute inset-0 -z-10 border-b border-white/10 bg-gradient-to-b from-black/55 via-black/35 to-transparent backdrop-blur-md" />
      )}
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FFD700]/60 via-[#FFD700]/30 to-[#FFD700]/60'
        )}
        aria-hidden
      />
      <div className="container pt-6 pb-5">
        <div className="flex items-center justify-between gap-6">
          <CrestLogo tone={tone} />

          <nav className="hidden lg:flex items-center gap-10">
            {menuItems.map((m) => {
              const links = NAV_DROPDOWNS[m.key];
              return (
                <div key={m.label} className="group relative">
                  <NavLink
                    to={m.href}
                    end={String(m.href) === String(ROUTES.home)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#FFD700] after:transition-all hover:after:w-full',
                        txt,
                        isActive && 'text-[#FFD700] after:w-full'
                      )
                    }
                  >
                    {m.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-80 transition-transform group-hover:rotate-180" />
                  </NavLink>

                  <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white shadow-[0_25px_55px_-20px_rgba(51,51,51,0.35)] border border-navy-100 rounded-md overflow-hidden min-w-[260px]">
                      {links.map((l) => (
                        <NavLink
                          key={l.label}
                          to={l.href}
                          className={({ isActive }) =>
                            cn(
                              'block px-5 py-3 text-[14px] font-semibold text-navy border-b border-navy-50 last:border-b-0',
                              'hover:bg-gold-50 hover:text-navy-700 hover:pl-6 transition-all duration-150',
                              isActive && 'text-navy-700 bg-gold-50'
                            )
                          }
                        >
                          {l.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            <NavLink
              to={ROUTES.contact}
              className={({ isActive }) =>
                cn(
                    'ml-2 btn text-xs tracking-[0.22em]',
                  tone === 'white'
                    ? 'border-white/20 bg-white/10 text-white backdrop-blur-sm hover:border-[#FFD700] hover:bg-[#FFD700] hover:text-charcoal'
                    : 'btn-secondary',
                  isActive && 'bg-[#FFD700] text-[#2E7D32] border-[#FFD700]'
                )
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {[
              { Icon: Instagram, label: 'Instagram', url: 'https://instagram.com/treeshedlodge' },
              { Icon: Facebook, label: 'Facebook', url: 'https://facebook.com/treeshedlodge' },
              {
                label: 'Pinterest',
                url: 'https://pinterest.com/treeshedlodge',
                svg: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 0 0-3.5 19.37c-.1-.84-.18-2.15.04-3.08l1.47-6.2s-.37-.74-.37-1.82c0-1.71 1-2.98 2.23-2.98 1.05 0 1.56.79 1.56 1.74 0 1.06-.67 2.64-1.02 4.1-.29 1.22.61 2.22 1.81 2.22 2.18 0 3.85-2.3 3.85-5.61 0-2.93-2.1-4.98-5.12-4.98-3.49 0-5.54 2.62-5.54 5.33 0 1.06.41 2.19.92 2.81.1.12.12.22.09.34l-.35 1.41c-.06.24-.19.29-.43.17-1.62-.75-2.63-3.11-2.63-5 0-4.08 2.96-7.83 8.55-7.83 4.49 0 7.98 3.2 7.98 7.47 0 4.46-2.82 8.06-6.74 8.06-1.32 0-2.55-.69-2.97-1.5l-.81 3.09c-.3 1.15-1.11 2.58-1.65 3.46A10 10 0 1 0 12 2z"/>
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={cn(
                  'w-9 h-9 grid place-items-center rounded-full border transition-all',
                  'hover:text-[#FFD700] hover:border-[#FFD700]',
                  tone === 'white'
                    ? 'border-white/20 text-white/85'
                    : 'border-navy/20 text-navy/70'
                )}
              >
                {s.Icon ? <s.Icon className="w-4 h-4" /> : s.svg}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpenMobile((v) => !v)}
            className={cn(
              'lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md transition-colors',
              tone === 'white' ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5'
            )}
            aria-label="Toggle menu"
            aria-expanded={openMobile}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="2">
              {openMobile ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {openMobile && (
        <div className={cn('lg:hidden px-6 pb-6 border-b border-white/10 backdrop-blur-md', tone === 'white' ? 'bg-black/70' : 'bg-white')}>
          <nav className={cn('flex flex-col gap-1 pt-2 border-t pt-5', divider)}>
            {menuItems.map((m) => (
              <NavLink
                key={m.label}
                to={m.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between py-3 text-base font-medium',
                    tone === 'white' ? 'text-white' : 'text-navy',
                    isActive && 'text-[#FFD700]'
                  )
                }
                onClick={() => setOpenMobile(false)}
              >
                {m.label}
                <ChevronDown className="w-4 h-4 opacity-70" />
              </NavLink>
            ))}
            <NavLink
              to={ROUTES.contact}
              onClick={() => setOpenMobile(false)}
              className="mt-4 btn btn-primary w-full text-xs tracking-[0.22em]"
            >
              Contact
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
