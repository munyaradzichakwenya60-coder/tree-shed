import { useState } from 'react';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { Mail, Send, Check, Award, MapPin, Users, CalendarClock } from 'lucide-react';
import { TREESHED_ASSETS } from '@/lib/page-utils';

const STATS = [
  { Icon: Award, value: '28', label: 'Years of service', caption: 'Est. 1998' },
  { Icon: MapPin, value: '2', label: 'Minutes from town', caption: '3A Fife Street, Kumalo' },
  { Icon: Users, value: '12K+', label: 'Happy guests', caption: '4.8 average rating' },
  { Icon: CalendarClock, value: '330', label: 'Sunny days', caption: 'Bulawayo · per year' },
];

export default function StatsNewsletterSection() {
  const wrap = useReveal<HTMLElement>();
  const stats = useReveal<HTMLDivElement>();
  const news = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      ref={wrap.ref}
      className={cn('relative py-24 bg-cream overflow-hidden reveal', wrap.visible && 'is-visible')}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] crest-pattern-gold"
        style={{ backgroundSize: '900px', backgroundPosition: 'center' }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div
          ref={stats.ref}
          className={cn(
            'grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 mb-20 reveal',
            stats.visible && 'is-visible'
          )}
        >
          {STATS.map(({ Icon, value, label, caption }, i) => (
            <div
              key={label}
              className="relative text-center px-4 py-8 rounded-sm bg-white border border-navy-100 hover:border-navy-300 hover:shadow-[0_20px_45px_-20px_rgba(46,125,50,0.35)] transition-all duration-500 group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="mx-auto mb-4 w-12 h-12 rounded-full bg-[#FFD700]/10 grid place-items-center text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-[#333333] transition-all duration-300">
                <Icon className="w-5 h-5 stroke-[1.6]" />
              </span>
               <p className="font-serif text-5xl text-[#2E7D32] leading-none mb-2">
                {value}
              </p>
               <p className="text-[11px] tracking-[0.22em] uppercase text-[#2E7D32] font-bold mb-1">
                {label}
              </p>
               <p className="text-xs text-[#333333]/55">{caption}</p>
            </div>
          ))}
        </div>

        <div
          ref={news.ref}
          className={cn(
            'relative rounded-sm overflow-hidden bg-gradient-to-br from-navy-800 via-navy-700 to-navy-800 text-white shadow-[0_40px_90px_-30px_rgba(46,125,50,0.55)] border border-gold/20 reveal',
            news.visible && 'is-visible'
          )}
        >
          <div
            className="pointer-events-none absolute -right-32 -top-32 w-[520px] h-[520px] opacity-[0.06] crest-pattern-gold"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${TREESHED_ASSETS.newsletterBackdrop})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,35,28,0.94)_0%,rgba(22,45,36,0.82)_48%,rgba(18,35,28,0.52)_100%)]" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,215,0,0.14),_transparent_55%)]" aria-hidden />

          <div className="relative z-10 px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="w-10 h-[1px] bg-gold" aria-hidden />
                <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/75">
                  The TreeShed Letter
                </span>
              </div>
              <h3 className="font-serif text-4xl sm:text-5xl leading-[1.08] mb-5">
                Off‑season rates &amp; <br /> Bulawayo events
              </h3>
              <p className="text-white/75 text-[15px] leading-[1.85] max-w-md">
                Be first to hear of private off‑season specials, Matobo weekend packages, Chef
                Rumbi&rsquo;s pop‑up dinners, and the Bulawayo garden events calendar. One curated
                letter per season; nothing more.
              </p>
            </div>

            <div className="w-full lg:max-w-lg lg:justify-self-end">
              {submitted ? (
                <div className="flex items-center gap-4 rounded-md bg-white/8 ring-1 ring-[#FFD700]/30 px-6 py-6 backdrop-blur-md">
                  <span className="shrink-0 w-12 h-12 rounded-full bg-[#FFD700]/15 ring-1 ring-[#FFD700]/40 grid place-items-center text-[#FFD700]">
                    <Check className="w-6 h-6" strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="font-serif text-2xl leading-tight mb-1">Welcome to the table.</p>
                    <p className="text-white/70 text-[13.5px] leading-[1.7]">
                      Your seat is reserved. The next TreeShed Letter will land in your inbox the
                      moment the season turns.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="w-full rounded-[28px] bg-white/7 ring-1 ring-white/10 backdrop-blur-md p-5 sm:p-6 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.7)]"
                >
                  <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-white/65 mb-3" htmlFor="nl-email">
                    Your email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-navy-500 pointer-events-none">
                        <Mail className="w-5 h-5 stroke-[1.6]" />
                      </span>
                      <input
                        id="nl-email"
                        type="email"
                         placeholder="info@treeshed.co.zw"
                        className="w-full rounded-full bg-white border-0 ring-1 ring-navy-100 focus:ring-2 focus:ring-[#FFD700] outline-none transition-all pl-14 pr-5 py-4 text-sm text-[#2E7D32] placeholder:text-navy-500 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.35)]"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="group btn btn-primary px-7 py-4 text-[11px] tracking-[0.22em]"
                    >
                      Subscribe
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-white/55 mt-3">
                    By subscribing, you agree to our privacy policy. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
