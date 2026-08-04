import useReveal from '@/hooks/useReveal';
import { cn } from '@/lib/utils';
import SmartImage from '@/components/SmartImage';
import { TREESHED_ASSETS } from '@/lib/page-utils';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  prompt?: string;
  imageSrc?: string;
  size?: 'sm' | 'md' | 'lg';
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  imageSrc,
  size = 'lg',
}: PageHeroProps) {
  const h = size === 'sm' ? 'h-[360px]' : size === 'md' ? 'h-[460px]' : 'min-h-[520px]';
  const wrap = useReveal<HTMLElement>();

  return (
    <section
      ref={wrap.ref}
      className={cn(
        'relative w-full overflow-hidden bg-navy reveal',
        wrap.visible && 'is-visible'
      )}
    >
      <div className={cn('relative w-full', h)}>
        <SmartImage
          src={imageSrc ?? TREESHED_ASSETS.homeHero}
          alt={title}
          eager
          className="absolute inset-0 w-full h-full object-cover img-zoom"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.42)_45%,rgba(0,0,0,0.05)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.15)_40%,rgba(0,0,0,0.68)_100%)]" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[500px] h-[500px] opacity-[0.07] crest-pattern"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 w-[500px] h-[500px] opacity-[0.07] rotate-45 crest-pattern"
          aria-hidden
        />
        <div className="container relative z-10 h-full flex flex-col justify-center pt-32 pb-16 lg:pt-36 text-white">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-[0.22em] uppercase text-white/75">
                {breadcrumb.map((b, i) => (
                  <li key={b.label + i} className="flex items-center gap-2">
                    {i > 0 && <span className="text-gold">/</span>}
                    <a href={b.href} className="hover:text-gold transition-colors">
                      {b.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <div className="flex items-center gap-4 mb-5">
              <span className="w-10 h-[1px] bg-gold" aria-hidden />
              <span className="eyebrow-label text-white/85">{eyebrow}</span>
            </div>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.02] max-w-4xl mb-5">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/80 text-[15px] lg:text-[17px] leading-[1.8] max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
