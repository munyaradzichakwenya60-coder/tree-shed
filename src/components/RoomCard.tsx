import useReveal from '@/hooks/useReveal';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/lib/routes';
import { Star, Maximize2, Users, Bath, BedDouble, Sparkles, ArrowRight } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { TREESHED_ASSETS } from '@/lib/page-utils';

export type RoomCardData = {
  id: string;
  name: string;
  tagline: string;
  imageSrc: string;
  pricePerNight: string;
  stars?: 4 | 5;
  ratingLabel?: string;
  status?: 'Available' | 'Sold Out' | 'Last Minute';
  payment?: string;
  size?: string;
  guests?: string;
  bath?: string;
  beds?: string;
};

export const DEFAULT_ROOMS: RoomCardData[] = [
  {
    id: 'deluxe-executive',
    name: 'Deluxe Executive Room',
    tagline:
      'Executive luxury suite featuring a plush king bed, elegant ensuite bathroom, dressing area, satellite TV, fast Wi-Fi, mini-bar fridge, and 24/7 solar/generator power backup.',
    imageSrc: TREESHED_ASSETS.roomCards[0],
    pricePerNight: '$155',
    stars: 5,
    ratingLabel: 'Signature Suite · 48 reviews',
    status: 'Available',
    payment: 'Bed & Breakfast',
    size: '38 m²',
    guests: '2 Adults',
    bath: 'Ensuite shower',
    beds: '1 King Bed',
  },
  {
    id: 'deluxe-double',
    name: 'Deluxe Double / Twin Room',
    tagline:
      'Spacious room with two double beds or generous double layout, garden view, satellite TV, fast Wi-Fi, mini-bar fridge, and writing desk. Ideal for work teams and families.',
    imageSrc: TREESHED_ASSETS.roomCards[1],
    pricePerNight: '$120',
    stars: 5,
    ratingLabel: 'Most Booked · 62 reviews',
    status: 'Available',
    payment: 'Bed & Breakfast',
    size: '32 m²',
    guests: '4 Guests',
    bath: 'Ensuite shower',
    beds: '2 Double Beds',
  },
  {
    id: 'standard-ensuite',
    name: 'Standard Ensuite Room',
    tagline:
      'Comfortable, quiet room with private ensuite bathroom, satellite TV, fast Wi-Fi, writing desk, power backup, and complimentary garden breakfast.',
    imageSrc: TREESHED_ASSETS.roomCards[2],
    pricePerNight: '$85',
    stars: 4,
    ratingLabel: 'Great Value · 74 reviews',
    status: 'Available',
    payment: 'Bed & Breakfast',
    size: '24 m²',
    guests: '2 Adults',
    bath: 'Ensuite bathroom',
    beds: '1 Double Bed',
  },
  {
    id: 'standard-economy',
    name: 'Standard Economy Room',
    tagline:
      'Value-focused accommodation for solo or budget travelers featuring satellite TV, work area, fast Wi-Fi, and access to clean private or shared bathroom facilities.',
    imageSrc: TREESHED_ASSETS.roomCards[3],
    pricePerNight: '$65',
    stars: 4,
    ratingLabel: 'Budget Luxury · 39 reviews',
    status: 'Available',
    payment: 'Bed & Breakfast',
    size: '18 m²',
    guests: '1-2 Guests',
    bath: 'Clean Shared/Private',
    beds: '1 Double / Single',
  },
];

type Props = {
  room: RoomCardData;
  reverse?: boolean;
  index?: number;
};

export default function RoomCard({ room, reverse = false, index = 0 }: Props) {
  const ref = useReveal<HTMLDivElement>();
  const statusTone =
    room.status === 'Sold Out'
      ? 'bg-rose-500/90'
      : room.status === 'Last Minute'
        ? 'bg-teal/95'
        : 'bg-gold/95';

  return (
    <article
      ref={ref.ref}
      className={cn(
        'grid grid-cols-1 lg:grid-cols-2 gap-0 border border-navy-100 bg-white shadow-sm hover:shadow-photo transition-shadow reveal',
        ref.visible && 'is-visible'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className={cn(
          'relative h-[360px] lg:h-auto overflow-hidden group',
          reverse ? 'lg:order-2' : 'lg:order-1'
        )}
      >
        <SmartImage
          src={room.imageSrc}
          alt={room.name}
          className="absolute inset-0 w-full h-full object-cover img-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <span
          className={cn(
            'absolute top-5 left-5 px-3.5 py-1.5 text-white text-[10px] font-bold tracking-[0.22em] uppercase rounded-sm shadow-md',
            statusTone
          )}
        >
          {room.status ?? 'Available'}
        </span>
      </div>

      <div className={cn('p-8 sm:p-10 lg:p-12 flex flex-col', reverse ? 'lg:order-1' : 'lg:order-2')}>
        <div className="flex items-center gap-3 mb-3">
          <div className="flex gap-0.5 text-gold">
            {Array.from({ length: room.stars ?? 5 }).map((_, s) => (
              <Star key={s} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          {room.ratingLabel && (
            <span className="text-xs text-charcoal/55">{room.ratingLabel}</span>
          )}
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl text-navy leading-[1.05] mb-4">
          {room.name}
        </h3>
        <p className="text-charcoal/70 text-[14.5px] leading-[1.85] mb-6 max-w-xl">
          {room.tagline}
        </p>

        <div className="mb-6">
          <span className="text-[10px] tracking-[0.22em] uppercase text-charcoal/55">
            Starting from
          </span>
          <div className="flex items-end gap-2 mt-1">
            <span className="font-serif text-4xl text-gold">{room.pricePerNight}</span>
            <span className="text-xs text-charcoal/55 pb-1 tracking-wide">/ NIGHT</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 pb-8 border-b border-navy/10">
          <Spec label="Status" value={room.status ?? 'Available'} />
          <Spec label="Payment" value={room.payment ?? 'Flexible'} />
          <Spec label="Size" value={room.size ?? 'n/a'} />
          <Spec label="Guests" value={room.guests ?? 'n/a'} />
          <Spec label="Bath" value={room.bath ?? 'n/a'} Icon={Bath} />
          <Spec label="Beds" value={room.beds ?? 'n/a'} Icon={BedDouble} />
          <Spec label="Area" value={room.size ?? 'n/a'} Icon={Maximize2} />
          <Spec label="Capacity" value={room.guests ?? 'n/a'} Icon={Users} />
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-auto">
          <Link
            to={`${ROUTES.booking}?room=${room.id}`}
            className="btn btn-primary px-8 py-3.5 text-[11px] tracking-[0.22em]"
          >
            Book Now
          </Link>
          <Link
            to={ROUTES.rooms}
            className="group btn btn-secondary px-6 py-3.5 text-[11px] tracking-[0.22em]"
          >
            More Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Spec({
  label,
  value,
  Icon = Sparkles,
}: {
  label: string;
  value: string;
  Icon?: React.ComponentType<any>;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="w-6 h-6 rounded-sm bg-gold/10 grid place-items-center text-gold mt-0.5 shrink-0">
        <Icon className="w-3.5 h-3.5 stroke-[1.6]" />
      </span>
      <div className="leading-tight">
        <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/45">{label}</p>
        <p className="text-sm font-semibold text-navy">{value}</p>
      </div>
    </div>
  );
}
