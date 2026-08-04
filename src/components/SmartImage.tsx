import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  size?: string;
};

/**
 * Drop-in <img> replacement with:
 *  - Branded skeleton shimmer while loading
 *  - Lazy loading below the fold (pass eager to skip)
 *  - Automatic retry on failure (up to 2 retries)
 */
export default function SmartImage({
  src,
  alt,
  className,
  eager = false,
  size,
}: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>(
    'idle',
  );
  const retries = useRef(0);
  const retryTimer = useRef<ReturnType<typeof setTimeout>>();

  const handleLoad = useCallback(() => {
    retries.current = 0;
    setStatus('loaded');
  }, []);

  const handleError = useCallback(() => {
    retries.current += 1;
    if (retries.current <= 2) {
      // Bump the query string to bust browser cache & trigger a fresh request
      const sep = src.includes('?') ? '&' : '?';
      setStatus('idle');
      retryTimer.current = setTimeout(() => {
        setStatus('loading');
      }, 800 * retries.current);
    } else {
      setStatus('error');
    }
  }, [src]);

  // Clean up retry timer on unmount
  useEffect(() => () => clearTimeout(retryTimer.current), []);

  // Derive retry-busted src
  const imgSrc =
    retries.current > 0 && status === 'loading'
      ? `${src}${src.includes('?') ? '&' : '?'}_r=${retries.current}`
      : src;

  const showSkeleton = status === 'idle' || status === 'loading';

  return (
    <>
      {/* Skeleton shimmer: visible while loading */}
      {showSkeleton && (
        <div
          className={cn(
            'absolute inset-0 bg-navy-200 animate-shimmer rounded-sm',
            )}
          aria-hidden
        />
      )}

      {/* The actual image */}
      <img
        key={imgSrc}
        src={imgSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onLoad={handleLoad}
        onError={handleError}
        className={cn(
          'transition-opacity duration-500',
          showSkeleton ? 'opacity-0' : 'opacity-100',
          className,
        )}
        style={size ? { contentVisibility: 'auto', containIntrinsicSize: size } : undefined}
      />

      {/* Error fallback: branded placeholder */}
      {status === 'error' && (
        <div
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-sm',
            'bg-navy-100/60 text-navy/40',
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.2}
            className="w-8 h-8"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span className="text-[10px] tracking-[0.15em] uppercase font-bold">
            Image unavailable
          </span>
        </div>
      )}
    </>
  );
}
