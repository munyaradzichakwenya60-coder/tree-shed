import { Calendar, ChevronDown, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/lib/routes';
import { todayISO, addDays } from '@/lib/booking';

export default function BookingForm() {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [checkIn, setCheckIn] = useState(todayISO());
  const [checkOut, setCheckOut] = useState(addDays(todayISO(), 1));
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.1 });
  const navigate = useNavigate();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: String(adults),
      children: String(children),
    });
    navigate(`${ROUTES.booking}?${params.toString()}`);
  };

  const inputBase =
    'w-full bg-cream-50/60 border border-navy/15 rounded-md px-4 pr-10 py-3 text-[15px] text-navy placeholder:text-navy/45 focus:outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20 transition-all group-hover:border-navy/25 font-medium';

  return (
    <section
      ref={ref}
      className={cn('relative z-30 -mt-20 px-6 lg:px-16 reveal', visible && 'is-visible')}
    >
      <form
        onSubmit={submit}
        className="max-w-6xl mx-auto bg-white rounded-xl shadow-[0_30px_80px_-20px_rgba(46,125,50,0.35)] ring-1 ring-navy/10 overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]"
      >
        <div className="group px-6 py-5 border-b lg:border-b-0 lg:border-r border-navy/10 transition-colors hover:bg-cream-50 relative">
          <label className="block text-[11px] tracking-[0.18em] uppercase text-navy/80 font-bold mb-2">
            Check-in <span className="text-gold-600">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkIn}
              min={todayISO()}
              onChange={(e) => {
                const v = e.target.value;
                setCheckIn(v);
                if (v && checkOut < v) setCheckOut(addDays(v, 1));
              }}
              className={inputBase}
            />
            <Calendar className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
          </div>
        </div>

        <div className="group px-6 py-5 border-b lg:border-b-0 lg:border-r border-navy/10 transition-colors hover:bg-cream-50 relative">
          <label className="block text-[11px] tracking-[0.18em] uppercase text-navy/80 font-bold mb-2">
            Check-out <span className="text-gold-600">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkOut}
              min={addDays(checkIn, 1)}
              onChange={(e) => setCheckOut(e.target.value)}
              className={inputBase}
            />
            <Calendar className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
          </div>
        </div>

        <div className="group px-6 py-5 border-b lg:border-b-0 lg:border-r border-navy/10 transition-colors hover:bg-cream-50 relative">
          <label className="block text-[11px] tracking-[0.18em] uppercase text-navy/80 font-bold mb-2">
            Adults
          </label>
          <div className="relative">
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full appearance-none bg-cream-50/60 border border-navy/15 rounded-md px-4 py-3 text-[15px] text-navy focus:outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20 transition-all group-hover:border-navy/25 font-semibold pr-10"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="bg-white text-navy">
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
          </div>
        </div>

        <div className="group px-6 py-5 border-b lg:border-b-0 lg:border-r border-navy/10 transition-colors hover:bg-cream-50 relative">
          <label className="block text-[11px] tracking-[0.18em] uppercase text-navy/80 font-bold mb-2">
            Children
          </label>
          <div className="relative">
            <select
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full appearance-none bg-cream-50/60 border border-navy/15 rounded-md px-4 py-3 text-[15px] text-navy focus:outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20 transition-all group-hover:border-navy/25 font-semibold pr-10"
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n} className="bg-white text-navy">
                  {n} {n === 1 ? 'Child' : 'Children'}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
          </div>
        </div>

        <button
          type="submit"
          className="relative group btn btn-primary w-full sm:w-auto px-10 py-5 text-[12px] tracking-[0.22em] overflow-hidden rounded-md"
        >
          <span className="relative z-10">Search</span>
          <Search className="w-4 h-4 relative z-10 text-charcoal/80" />
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-white/0 via-white/30 to-white/0" />
        </button>
      </form>
    </section>
  );
}
