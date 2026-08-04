import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import { ROUTES } from '@/lib/routes';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { img, TREESHED_ASSETS } from '@/lib/page-utils';

export default function ContactPage() {
  const wrap = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-charcoal overflow-x-hidden">
      <Navbar tone="white" />
      <main>
        <PageHero
          eyebrow="Get in touch"
          title="Contact & Reservations"
          subtitle="Our reception and concierge team is available 24/7 to assist with room bookings, conference inquiries, and airport transfers."
          breadcrumb={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Contact', href: ROUTES.contact },
          ]}
          imageSrc={TREESHED_ASSETS.aboutStory}
          size="md"
        />

        <section
          ref={wrap.ref}
          className={cn(
            'container py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 reveal',
            wrap.visible && 'is-visible'
          )}
        >
          <aside className="lg:col-span-4 space-y-6">
            <InfoCard
              Icon={MapPin}
              title="Lodge Address"
              lines={['3A Fife Street (Airport Rd)', 'Bulawayo, Zimbabwe']}
              delay={0}
            />
            <InfoCard
              Icon={Phone}
              title="Reservations & Desk"
              lines={['+263 71 753 3563 (24h)', '+263 71 753 3563 (Conferences & Events)']}
              delay={1}
            />
            <InfoCard
              Icon={Mail}
              title="Email"
              lines={['info@treeshed.co.zw', 'bookings@treeshed.co.zw']}
              delay={2}
            />
            <InfoCard
              Icon={Clock}
              title="Lodge Hours"
              lines={['Reception · 24/7', 'Check-in · 14:00 | Check-out · 10:00']}
              delay={3}
            />
          </aside>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-8 bg-white border border-gold/10 rounded-sm p-8 sm:p-10 lg:p-14 shadow-photo"
          >
            <div className="eyebrow">
              <span className="w-10 h-[1px] bg-gold" />
              <span className="eyebrow-label text-navy/70">Send a message</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.08] mb-6">
              We&rsquo;ll reply within <span className="italic text-gold">2 hours.</span>
            </h2>
            <p className="text-charcoal/70 text-[15px] leading-[1.85] mb-10 max-w-xl">
              Prefer to talk? Call +263 71 753 3563. Or tell us a little about your stay or event requirements and our team will get right back to you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <Field label="Full Name" placeholder="Tariro Moyo" required />
              <Field label="Email" type="email" placeholder="tariro@example.com" required />
              <Field label="Phone" type="tel" placeholder="+263 …" />
              <Field label="Interested in" as="select">
                <option>Just a question</option>
                <option>Room Reservation</option>
                <option>Conference &amp; Events</option>
                <option>Weddings &amp; Private Parties</option>
                <option>Corporate Group Booking</option>
              </Field>
            </div>
            <Field label="Message" as="textarea" rows={6} placeholder="Dates, number of guests, room type or conference setup needed…" required />
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <p className="text-xs text-charcoal/55">
                By sending you agree to our privacy policy. We never share guest details.
              </p>
              <button
                type="submit"
                disabled={sent}
                className="btn btn-primary px-10 py-4 text-[11px] tracking-[0.25em] disabled:pointer-events-none disabled:opacity-60"
              >
                {sent ? 'Message Sent · Thank you' : 'Send Message'}
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-[0.22em] uppercase text-charcoal/50">Follow</span>
                {[
                  { Icon: Instagram, label: 'Instagram', url: 'https://instagram.com/treeshedlodge' },
                  { Icon: Facebook, label: 'Facebook', url: 'https://facebook.com/treeshedlodge' },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 grid place-items-center rounded-full border border-navy/20 text-navy/70 hover:border-gold hover:text-gold transition-all"
                  >
                    <s.Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <a
                href="mailto:info@treeshed.co.zw"
                className="text-sm font-semibold text-navy hover:text-gold transition-colors"
              >
                info@treeshed.co.zw
              </a>
            </div>
          </form>
        </section>

        <section className="w-full h-[420px] lg:h-[520px] relative">
          <img
            src={TREESHED_ASSETS.contactMap}
            alt="TreeShed lodge area map"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
          <div className="container relative z-10 h-full flex items-end pb-14">
            <div className="bg-white shadow-photo rounded-sm p-6 sm:p-8 max-w-md border border-gold/10">
              <p className="eyebrow-label text-navy/70 mb-2">TreeShed Guest Lodge</p>
              <p className="font-serif text-3xl text-navy leading-tight mb-3">
                3A Fife Street, Bulawayo
              </p>
              <p className="text-xs text-charcoal/65">
                Conveniently located along Airport Road. 15-20 minutes drive from Joshua Mqabuko Nkomo International Airport, 2 minutes from Bulawayo CBD.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function InfoCard({
  Icon,
  title,
  lines,
  delay = 0,
}: {
  Icon: React.ComponentType<any>;
  title: string;
  lines: string[];
  delay?: number;
}) {
  const r = useReveal<HTMLDivElement>();
  return (
    <div
      ref={r.ref}
      className={cn(
        'relative bg-white border border-gold/10 rounded-sm p-7 hover:shadow-photo hover:border-gold/40 transition-all reveal',
        r.visible && 'is-visible'
      )}
      style={{ transitionDelay: `${delay * 60}ms` }}
    >
      <span className="absolute -top-3 left-7 w-10 h-10 rounded-full bg-gold grid place-items-center text-charcoal shadow-md">
        <Icon className="w-4.5 h-4.5 stroke-[1.8]" />
      </span>
      <h3 className="ml-14 text-[11px] tracking-[0.22em] uppercase font-bold text-navy/55 mb-2">
        {title}
      </h3>
      <ul className="ml-14 space-y-1">
        {lines.map((l) => (
          <li key={l} className="text-sm text-navy leading-relaxed">
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

type FieldProps = {
  label: string;
  as?: 'input' | 'textarea' | 'select';
  rows?: number;
  children?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>;

function Field({
  label,
  as = 'input',
  rows,
  children,
  ...rest
}: FieldProps) {
  const base =
    'w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy placeholder:text-charcoal/45';
  return (
    <label className="block">
      <span className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
        {label}
      </span>
      {as === 'textarea' ? (
        <textarea
          className={cn(base, 'resize-none')}
          rows={rows ?? 5}
          {...(rest as unknown as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : as === 'select' ? (
        <select className={cn(base, 'appearance-none')}>{children}</select>
      ) : (
        <input className={base} {...rest} />
      )}
    </label>
  );
}
