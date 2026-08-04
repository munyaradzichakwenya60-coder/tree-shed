import { DEFAULT_ROOMS, type RoomCardData } from '@/components/RoomCard';

export type StaySearch = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomId?: string;
};

export type BookingDetails = {
  roomId: string;
  guestName: string;
  email: string;
  phone: string;
  notes?: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
};

export type Booking = {
  ref: string;
  createdAt: string;
} & BookingDetails;

const STORAGE_KEY = 'treeshed-bookings';
const STAY_STORAGE_KEY = 'treeshed-stay-search';

export function parsePrice(pricePerNight: string): number {
  const n = Number.parseFloat(pricePerNight.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function getRoomById(roomId: string | null | undefined): RoomCardData | undefined {
  return DEFAULT_ROOMS.find((r) => r.id === roomId);
}

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = new Date(`${checkIn}T12:00:00`).getTime();
  const b = new Date(`${checkOut}T12:00:00`).getTime();
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

export function isValidRange(checkIn: string, checkOut: string): boolean {
  if (!checkIn || !checkOut) return false;
  const nights = nightsBetween(checkIn, checkOut);
  return nights >= 1 && nights <= 30;
}

export function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function nightsLabel(nights: number): string {
  return `${nights} night${nights === 1 ? '' : 's'}`;
}

export function generateRef(): string {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  const chars = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
  const num = String(Math.floor(1000 + Math.random() * 9000));
  return `TS-${chars}${num}`;
}

export function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Booking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): Booking[] {
  const all = loadBookings();
  all.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return all;
}

export function loadStaySearch(): Partial<StaySearch> {
  try {
    const raw = localStorage.getItem(STAY_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<StaySearch>;
  } catch {
    return {};
  }
}

export function saveStaySearch(search: StaySearch) {
  localStorage.setItem(STAY_STORAGE_KEY, JSON.stringify(search));
}

export function buildBookingEmail(booking: Booking, room: RoomCardData | undefined): string {
  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const rate = parsePrice(room?.pricePerNight ?? '0');
  const total = nights * rate;
  const lines = [
    `Booking reference: ${booking.ref}`,
    '',
    `Room: ${room?.name ?? booking.roomId}`,
    `Check-in: ${formatDate(booking.checkIn)}`,
    `Check-out: ${formatDate(booking.checkOut)}`,
    `Nights: ${nightsLabel(nights)}`,
    `Guests: ${booking.adults} adult${booking.adults === 1 ? '' : 's'}${
      booking.children > 0 ? `, ${booking.children} child${booking.children === 1 ? '' : 'ren'}`
      : ''
    }`,
    `Estimated total: US$${total} (per night US$${rate}, B&B)`,
    '',
    `Guest: ${booking.guestName}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone || 'not provided'}`,
  ];
  if (booking.notes) {
    lines.push('', `Special requests: ${booking.notes}`);
  }
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:bookings@treeshed.co.zw?subject=${encodeURIComponent(
    `Booking request ${booking.ref} - ${room?.name ?? ''}`
  )}&body=${body}`;
}
