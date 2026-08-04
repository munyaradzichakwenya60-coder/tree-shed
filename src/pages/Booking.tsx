import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SmartImage from '@/components/SmartImage';
import { ROUTES } from '@/lib/routes';
import { TREESHED_ASSETS } from '@/lib/page-utils';
import { DEFAULT_ROOMS, type RoomCardData } from '@/components/RoomCard';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import {
  Calendar, Users, BedDouble, CheckCircle2, ShieldCheck, ChevronLeft, ChevronRight,
  Wifi, Mail, Phone, Clock, ArrowRight,
} from 'lucide-react';
import {
  parsePrice, getRoomById, todayISO, addDays, nightsBetween, isValidRange,
  formatDate, nightsLabel, generateRef, saveBooking, loadStaySearch,
  saveStaySearch, buildBookingEmail, type Booking,
} from '@/lib/booking';

const STEPS = ['Dates & guests', 'Choose a room', 'Your details', 'Review'];

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const wrap = useReveal<HTMLElement>();

  const defaultIn = searchParams.get('checkIn') ?? loadStaySearch().checkIn ?? todayISO();
  const defaultOut = searchParams.get('checkOut') ?? loadStaySearch().checkOut ?? addDays(todayISO(), 1);
  const defaultAdults = Number(searchParams.get('adults')) || loadStaySearch().adults || 1;
  const defaultChildren = Number(searchParams.get('children')) || loadStaySearch().children || 0;
  const defaultRoomId = searchParams.get('room') ?? loadStaySearch().roomId ?? '';

  const [step, setStep] = useState(0);
  const [checkIn, setCheckIn] = useState(defaultIn);
  const [checkOut, setCheckOut] = useState(defaultOut);
  const [adults, setAdults] = useState(defaultAdults);
  const [children, setChildren] = useState(defaultChildren);
  const [roomId, setRoomId] = useState(defaultRoomId);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [error, setError] = useState('');

  const nights = nightsBetween(checkIn, checkOut);
  const selectedRoom = getRoomById(roomId);
  const rate = parsePrice(selectedRoom?.pricePerNight ?? '0');
  const total = nights * rate;

  const guestCapacity = selectedRoom?.guests
    ? Number.parseInt(selectedRoom.guests) || 2
    : 2;
  const overCapacity = (adults + children) > guestCapacity;

  const canContinue = useMemo(() => {
    if (step === 0) return isValidRange(checkIn, checkOut) && !overCapacity;
    if (step === 1) return Boolean(selectedRoom);
    if (step === 2) return guestName.trim().length >= 2 && /\S+@\S+\.\S+/.test(email);
    return true;
  }, [step, checkIn, checkOut, overCapacity, selectedRoom, guestName, email]);

  const persistSearch = () => {
    saveStaySearch({ checkIn, checkOut, adults, children, roomId });
  };

  const next = () => {
    if (step === 0) persistSearch();
    if (canContinue && step < STEPS.length - 1) {
      setStep(step + 1);
      setError('');
    } else if (step === STEPS.length - 1) {
      confirmBooking();
    }
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
    else navigate(-1);
  };

  const confirmBooking = () => {
    if (!selectedRoom) return;
    const booking: Booking = {
      ref: generateRef(),
      createdAt: new Date().toISOString(),
      roomId: selectedRoom.id,
      guestName: guestName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
      checkIn,
      checkOut,
      adults,
      children,
    };
    saveBooking(booking);
    setConfirmed(booking);
    persistSearch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    setConfirmed(null);
    setStep(0);
    setRoomId('');
    setGuestName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setCheckIn(todayISO());
    setCheckOut(addDays(todayISO(), 1));
    setAdults(1);
    setChildren(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream text-charcoal overflow-x-hidden">
      <Navbar tone="white" />
      <main>
        <PageHero
          eyebrow="Reservations"
          title="Book your stay"
          subtitle="Pick your dates, choose a room, and confirm in under a minute. Your request is held instantly and our reception team confirms within two hours."
          breadcrumb={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Book', href: ROUTES.booking },
          ]}
          imageSrc={TREESHED_ASSETS.roomsHero}
          size="md"
        />

        <section
          ref={wrap.ref}
          className={cn('container py-16 lg:py-24 reveal', wrap.visible && 'is-visible')}
        >
          {confirmed ? (
            <Confirmation booking={confirmed} onReset={reset} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8">
                <Stepper current={step} />

                <div className="bg-white border border-gold/10 rounded-sm shadow-photo p-7 sm:p-10 mt-8">
                  {step === 0 && (
                    <DatesStep
                      checkIn={checkIn}
                      checkOut={checkOut}
                      adults={adults}
                      children={children}
                      setCheckIn={(v) => setCheckIn(v)}
                      setCheckOut={(v) => setCheckOut(v)}
                      setAdults={(v) => setAdults(v)}
                      setChildren={(v) => setChildren(v)}
                    />
                  )}

                  {step === 1 && (
                    <RoomStep
                      selectedId={roomId}
                      onSelect={(id) => setRoomId(id)}
                      overCapacity={overCapacity}
                    />
                  )}

                  {step === 2 && (
                    <GuestStep
                      guestName={guestName}
                      email={email}
                      phone={phone}
                      notes={notes}
                      setGuestName={(v) => setGuestName(v)}
                      setEmail={(v) => setEmail(v)}
                      setPhone={(v) => setPhone(v)}
                      setNotes={(v) => setNotes(v)}
                    />
                  )}

                  {step === 3 && selectedRoom && (
                    <ReviewStep
                      checkIn={checkIn}
                      checkOut={checkOut}
                      adults={adults}
                      children={children}
                      room={selectedRoom}
                    />
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-navy/10">
                    <button
                      type="button"
                      onClick={back}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {step === 0 ? 'Back to site' : 'Back'}
                    </button>

                    <div className="flex items-center gap-4">
                      {!canContinue && step !== 3 && (
                        <p className="text-xs text-rose-600/80 max-w-[220px] sm:text-right">
                          {error || (step === 0 && overCapacity
                            ? 'Room capacity exceeded for this party size.'
                            : 'Complete the required fields to continue.')}
                        </p>
                      )}
                      <button
                        type="button"
                        disabled={!canContinue}
                        onClick={next}
                        className={cn(
                          'btn px-9 py-3.5 text-[11px] tracking-[0.22em] transition-all',
                          canContinue
                            ? 'btn-primary'
                            : 'bg-charcoal/15 text-charcoal/50 cursor-not-allowed'
                        )}
                      >
                        {step === STEPS.length - 1 ? (
                          <>
                            Confirm booking <CheckCircle2 className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            Continue <ChevronRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <SummaryCard
                  checkIn={checkIn}
                  checkOut={checkOut}
                  adults={adults}
                  children={children}
                  room={selectedRoom}
                  nights={nights}
                  total={total}
                />
                <div className="mt-6 bg-navy text-white rounded-sm p-7">
                  <p className="flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-bold text-white/80 mb-4">
                    <ShieldCheck className="w-4 h-4 text-gold" /> Why book direct
                  </p>
                  <ul className="space-y-3 text-[13px] leading-relaxed text-white/85">
                    <li className="flex items-start gap-2.5">
                      <span className="text-gold mt-0.5">·</span>
                      No booking fees, ever. Best rate guaranteed.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-gold mt-0.5">·</span>
                      Instant hold, confirmed by our team within 2 hours.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-gold mt-0.5">·</span>
                      Free cancellation up to 48 hours before arrival.
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-gold mt-0.5">·</span>
                      Complimentary airport pickup on stays of 3+ nights.
                    </li>
                  </ul>
                  <a
                    href="mailto:bookings@treeshed.co.zw"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-400 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" /> bookings@treeshed.co.zw
                  </a>
                </div>
              </aside>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-3">
      {STEPS.map((label, i) => (
        <li key={label} className="flex items-center gap-2 sm:gap-3 flex-1">
          <div className="flex items-center gap-2.5 flex-1">
            <span
              className={cn(
                'w-8 h-8 rounded-full grid place-items-center text-[11px] font-bold shrink-0 transition-colors',
                i < current
                  ? 'bg-navy text-white'
                  : i === current
                    ? 'bg-gold text-charcoal'
                    : 'bg-white border border-navy/20 text-navy/50'
              )}
            >
              {i < current ? '✓' : i + 1}
            </span>
            <span
              className={cn(
                'hidden sm:block text-[11px] font-bold tracking-[0.14em] uppercase',
                i === current ? 'text-navy' : 'text-charcoal/45'
              )}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <span
              className={cn(
                'h-[1px] flex-1 min-w-4',
                i < current ? 'bg-navy' : 'bg-navy/15'
              )}
              aria-hidden
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function DatesStep({
  checkIn, checkOut, adults, children,
  setCheckIn, setCheckOut, setAdults, setChildren,
}: {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  setCheckIn: (v: string) => void;
  setCheckOut: (v: string) => void;
  setAdults: (v: number) => void;
  setChildren: (v: number) => void;
}) {
  const nights = nightsBetween(checkIn, checkOut);
  const invalid = checkIn && checkOut && !isValidRange(checkIn, checkOut);

  return (
    <div>
      <div className="eyebrow">
        <span className="w-10 h-[1px] bg-gold" />
        <span className="eyebrow-label text-navy/70">Step 1 of 4</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-[1.08] mb-2">
        When are you <span className="italic text-gold">staying?</span>
      </h2>
      <p className="text-charcoal/70 text-[15px] leading-[1.85] mb-8">
        Check-in is from 14:00 and check-out by 10:00. Stays run from 1 to 30 nights.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Check-in <span className="text-gold">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkIn}
              min={todayISO()}
              onChange={(e) => {
                const v = e.target.value;
                setCheckIn(v);
                if (v && checkOut && nightsBetween(v, checkOut) < 1) {
                  setCheckOut(addDays(v, 1));
                }
              }}
              className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 pr-10 py-3 text-sm text-navy"
            />
            <Calendar className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
          </div>
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Check-out <span className="text-gold">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkOut}
              min={addDays(checkIn, 1)}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 pr-10 py-3 text-sm text-navy"
            />
            <Calendar className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
          </div>
        </div>
      </div>

      {invalid && (
        <p className="text-xs text-rose-600 mb-4">
          Please choose a valid range of at least 1 night and no more than 30 nights.
        </p>
      )}

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Adults <span className="text-gold">*</span>
          </label>
          <select
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy appearance-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Children
          </label>
          <select
            value={children}
            onChange={(e) => setChildren(Number(e.target.value))}
            className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy appearance-none"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'Child' : 'Children'}</option>
            ))}
          </select>
        </div>
      </div>

      {checkIn && checkOut && isValidRange(checkIn, checkOut) && (
        <p className="mt-6 flex items-center gap-2 text-sm text-navy bg-navy/5 rounded-sm px-4 py-3">
          <Clock className="w-4 h-4 text-gold" />
          <span>
            {formatDate(checkIn)} → {formatDate(checkOut)} · {nightsLabel(nights)}
          </span>
        </p>
      )}
    </div>
  );
}

function RoomStep({
  selectedId,
  onSelect,
  overCapacity,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  overCapacity: boolean;
}) {
  return (
    <div>
      <div className="eyebrow">
        <span className="w-10 h-[1px] bg-gold" />
        <span className="eyebrow-label text-navy/70">Step 2 of 4</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-[1.08] mb-2">
        Choose your <span className="italic text-gold">room</span>
      </h2>
      <p className="text-charcoal/70 text-[15px] leading-[1.85] mb-7">
        All rates include breakfast on the veranda, fiber Wi‑Fi, and complimentary bottled water.
      </p>

      {overCapacity && (
        <p className="text-xs text-rose-600 bg-rose-50 rounded-sm px-4 py-3 mb-6">
          The party size you selected in the previous step exceeds the capacity of every room. Go
          back and adjust the guest count.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEFAULT_ROOMS.map((room) => {
          const active = selectedId === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelect(room.id)}
              className={cn(
                'text-left rounded-sm overflow-hidden border bg-white transition-all group',
                active
                  ? 'border-gold ring-2 ring-gold/30 shadow-photo'
                  : 'border-navy/10 hover:border-gold/50 hover:shadow-photo'
              )}
            >
              <div className="relative h-48 overflow-hidden">
                <SmartImage
                  src={room.imageSrc}
                  alt={room.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                {active && (
                  <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gold text-charcoal grid place-items-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-white/70 mb-0.5">
                      {room.guests} · {room.size}
                    </p>
                    <h3 className="font-serif text-lg leading-tight">{room.name}</h3>
                  </div>
                  <p className="font-serif text-xl text-gold whitespace-nowrap">{room.pricePerNight}</p>
                </div>
              </div>
              <div className="px-4 py-4">
                <div className="flex items-center gap-4 text-xs text-charcoal/60">
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-gold" />{room.guests}</span>
                  <span className="flex items-center gap-1.5"><BedDouble className="w-3.5 h-3.5 text-gold" />{room.beds}</span>
                  <span className="flex items-center gap-1.5"><Wifi className="w-3.5 h-3.5 text-gold" />Fiber</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GuestStep({
  guestName, email, phone, notes,
  setGuestName, setEmail, setPhone, setNotes,
}: {
  guestName: string;
  email: string;
  phone: string;
  notes: string;
  setGuestName: (v: string) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setNotes: (v: string) => void;
}) {
  return (
    <div>
      <div className="eyebrow">
        <span className="w-10 h-[1px] bg-gold" />
        <span className="eyebrow-label text-navy/70">Step 3 of 4</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-[1.08] mb-2">
        Who's <span className="italic text-gold">checking in?</span>
      </h2>
      <p className="text-charcoal/70 text-[15px] leading-[1.85] mb-8">
        We'll send your confirmation and any booking updates to this email.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Full name <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Tariro Moyo"
            className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy placeholder:text-charcoal/45"
          />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Email <span className="text-gold">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tariro@example.com"
            className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy placeholder:text-charcoal/45"
          />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
            Phone <span className="text-charcoal/30">(optional)</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+263 …"
            className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy placeholder:text-charcoal/45"
          />
        </div>
      </div>
      <div className="mt-5">
        <label className="block text-[11px] tracking-[0.22em] uppercase font-bold text-navy/60 mb-2">
          Special requests <span className="text-charcoal/30">(optional)</span>
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          placeholder="Airport transfer, late arrival, dietary needs, room preference…"
          className="w-full rounded-sm bg-cream/60 border border-navy/10 focus:border-gold focus:ring-1 focus:ring-gold/40 outline-none transition-all px-4 py-3 text-sm text-navy placeholder:text-charcoal/45 resize-none"
        />
      </div>
    </div>
  );
}

function ReviewStep({
  checkIn, checkOut, adults, children, room,
}: {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  room: RoomCardData;
}) {
  return (
    <div>
      <div className="eyebrow">
        <span className="w-10 h-[1px] bg-gold" />
        <span className="eyebrow-label text-navy/70">Step 4 of 4 · Review</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl text-navy leading-[1.08] mb-6">
        Looks <span className="italic text-gold">wonderful.</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="relative h-52 rounded-sm overflow-hidden">
          <SmartImage src={room.imageSrc} alt={room.name} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2.5">
            <BedDouble className="w-4 h-4 text-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Room</p>
              <p className="font-semibold text-navy">{room.name}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Dates</p>
              <p className="font-semibold text-navy">
                {formatDate(checkIn)} → {formatDate(checkOut)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Users className="w-4 h-4 text-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Guests</p>
              <p className="font-semibold text-navy">
                {adults} adult{adults === 1 ? '' : 's'}
                {children > 0 ? `, ${children} child${children === 1 ? '' : 'ren'}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  checkIn, checkOut, adults, children, room, nights, total,
}: {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  room?: RoomCardData;
  nights: number;
  total: number;
}) {
  const rate = parsePrice(room?.pricePerNight ?? '0');
  return (
    <div className="bg-white border border-gold/10 rounded-sm shadow-photo p-7 lg:sticky lg:top-8">
      <p className="eyebrow-label text-navy/70 mb-4">Booking summary</p>

      <div className="space-y-3 text-sm mb-6">
        <div className="flex items-start gap-2.5">
          <Calendar className="w-4 h-4 text-gold mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Dates</p>
            <p className="font-semibold text-navy">
              {checkIn && checkOut ? `${formatDate(checkIn)} → ${formatDate(checkOut)}` : '—'}
            </p>
            <p className="text-xs text-charcoal/55">{nights > 0 ? nightsLabel(nights) : '—'}</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Users className="w-4 h-4 text-gold mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Guests</p>
            <p className="font-semibold text-navy">
              {adults} adult{adults === 1 ? '' : 's'}
              {children > 0 ? `, ${children} child${children === 1 ? '' : 'ren'}` : ''}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <BedDouble className="w-4 h-4 text-gold mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Room</p>
            <p className="font-semibold text-navy">{room ? room.name : 'Select a room'}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-navy/10 pt-5">
        <div className="flex justify-between text-sm text-charcoal/70 mb-1.5">
          <span>{room?.pricePerNight ?? '$0'} × {nights} night{nights === 1 ? '' : 's'}</span>
          <span>US${rate * nights}</span>
        </div>
        <div className="flex justify-between text-sm text-charcoal/70 mb-1.5">
          <span>Breakfast (included)</span>
          <span className="text-navy-600 font-semibold">Free</span>
        </div>
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-navy/10">
          <span className="text-[11px] tracking-[0.22em] uppercase font-bold text-navy/70">Estimated total</span>
          <span className="font-serif text-3xl text-gold">US${total}</span>
        </div>
        <p className="text-[11px] text-charcoal/50 mt-2">
          Pay at the lodge. Full balance due on check-in; free cancellation up to 48 hours prior.
        </p>
      </div>
    </div>
  );
}

function Confirmation({ booking, onReset }: { booking: Booking; onReset: () => void }) {
  const room = getRoomById(booking.roomId);
  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const rate = parsePrice(room?.pricePerNight ?? '0');
  const total = nights * rate;

  return (
    <div className="max-w-3xl mx-auto text-center">
      <div className="w-20 h-20 mx-auto rounded-full bg-gold text-charcoal grid place-items-center mb-7 shadow-[0_20px_50px_-10px_rgba(255,215,0,0.6)]">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <p className="eyebrow-label text-navy/70 mb-3">Booking received</p>
      <h2 className="font-serif text-4xl sm:text-5xl text-navy leading-[1.05] mb-3">
        Your room is <span className="italic text-gold">held.</span>
      </h2>
      <p className="text-charcoal/70 text-[15px] leading-[1.85] max-w-xl mx-auto mb-8">
        We've saved your request. Our reception team will confirm by email within two hours.
        Quote your reference if you call ahead.
      </p>

      <div className="bg-white border border-gold/10 rounded-sm shadow-photo p-8 sm:p-10 text-left mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-navy/10">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-charcoal/50 mb-1">Booking reference</p>
            <p className="font-serif text-3xl text-gold">{booking.ref}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] tracking-[0.22em] uppercase text-charcoal/50 mb-1">Guest</p>
            <p className="font-semibold text-navy">{booking.guestName}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Room</p>
            <p className="font-semibold text-navy">{room?.name ?? booking.roomId}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Dates</p>
            <p className="font-semibold text-navy">{formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Nights</p>
            <p className="font-semibold text-navy">{nightsLabel(nights)}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Guests</p>
            <p className="font-semibold text-navy">
              {booking.adults} adult{booking.adults === 1 ? '' : 's'}
              {booking.children > 0 ? `, ${booking.children} child${booking.children === 1 ? '' : 'ren'}` : ''}
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Estimated total</p>
            <p className="font-semibold text-navy">US${total} (pay at lodge)</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Contact</p>
            <p className="font-semibold text-navy">{booking.email}</p>
          </div>
        </div>

        {booking.notes && (
          <div className="mt-6 pt-5 border-t border-navy/10">
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50 mb-1">Special requests</p>
            <p className="text-sm text-charcoal/75">{booking.notes}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={buildBookingEmail(booking, room)}
          className="btn btn-primary px-8 py-3.5 text-[11px] tracking-[0.22em]"
        >
          <Mail className="w-4 h-4" /> Email this booking
        </a>
        <button
          type="button"
          onClick={onReset}
          className="btn btn-secondary px-8 py-3.5 text-[11px] tracking-[0.22em]"
        >
          <ArrowRight className="w-4 h-4" /> Make another booking
        </button>
      </div>

      <p className="mt-10 text-sm text-charcoal/60 flex items-center justify-center gap-2">
        <Phone className="w-4 h-4 text-gold" />
        Questions? Call reservations 24/7 on +263 71 753 3563
      </p>
    </div>
  );
}
