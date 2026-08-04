import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import { TREESHED_ASSETS } from '@/lib/page-utils';

export default function Hero() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0 });

  return (
    <section
      ref={ref}
      className={cn(
        'relative isolate min-h-screen overflow-hidden bg-[#0b1418] px-4 pb-10 pt-24 sm:px-6 sm:pb-12 lg:px-10 lg:pt-28',
        'reveal',
        visible && 'is-visible'
      )}
    >
      <img
        src={TREESHED_ASSETS.homeHero}
        alt="TreeShed lodge exterior surrounded by greenery"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: 'center 58%' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.4)_40%,rgba(0,0,0,0.7)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.5)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.22)_0%,transparent_24%,transparent_76%,rgba(0,0,0,0.22)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" />

      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col justify-between">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[min(90vw,68rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/25 blur-3xl" />
        <div className="flex flex-1 items-center justify-center px-2 pb-20 pt-24 text-center sm:pt-28 lg:px-12 lg:pb-28">
          <div className="relative z-10 max-w-3xl">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.5em] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)] sm:text-[0.72rem]">
              Explore
            </p>
            <h1 className="mt-4 font-sans text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.5)] sm:text-[3.4rem] lg:text-[4.6rem]">
              TreeShed Escape
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)] sm:text-[0.95rem]">
              A fresh forest-lodge arrival with calm architecture, warm rooms, and a quieter stay in
              Bulawayo.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/booking"
                className="btn btn-primary"
              >
                Book stay
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/rooms"
                className="btn btn-secondary"
              >
                View rooms
              </Link>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-black/45 px-4 py-2 text-sm text-white shadow-[0_14px_30px_-22px_rgba(0,0,0,0.7)] ring-1 ring-white/20 backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-[#d3b068]" />
              <span className="font-medium">Bulawayo, Zimbabwe</span>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/90 drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
              Real lodge photography. Quiet comfort. Direct booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
