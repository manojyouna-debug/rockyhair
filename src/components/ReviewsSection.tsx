import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/salonData';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef<number | null>(null);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const isPlayingRef = useRef(true);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const normalizeOffset = useCallback((value: number) => {
    const half = halfWidthRef.current;
    if (half <= 0) return 0;
    let next = value % half;
    if (next < 0) next += half;
    return next;
  }, []);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
      offsetRef.current = normalizeOffset(offsetRef.current);
      applyTransform();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const half = halfWidthRef.current;
      if (half > 0) {
        if (targetOffsetRef.current !== null) {
          const diff = targetOffsetRef.current - offsetRef.current;
          if (Math.abs(diff) < 0.8) {
            offsetRef.current = normalizeOffset(targetOffsetRef.current);
            targetOffsetRef.current = null;
          } else {
            offsetRef.current += diff * Math.min(1, dt * 10);
          }
          applyTransform();
        } else if (isPlayingRef.current && !isHoveredRef.current && !isDraggingRef.current) {
          const speedPxPerSec = window.innerWidth < 640 ? 28 : 38;
          offsetRef.current = normalizeOffset(offsetRef.current + speedPxPerSec * dt);
          applyTransform();
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [applyTransform, normalizeOffset]);

  const nudgeByCard = (direction: -1 | 1) => {
    const stepSize = window.innerWidth < 640 ? 300 : 400;
    const base = targetOffsetRef.current ?? offsetRef.current;
    targetOffsetRef.current = base + direction * stepSize;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isDraggingRef.current = true;
    targetOffsetRef.current = null;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    offsetRef.current = normalizeOffset(dragStartOffsetRef.current - dx);
    applyTransform();
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const duplicatedReviews = [...CUSTOMER_REVIEWS, ...CUSTOMER_REVIEWS];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-t border-[#00B7FF]/12 bg-[#08152D]/60 py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute left-1/3 top-0 h-64 w-64 rounded-full bg-[#1677FF]/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            GOOGLE REVIEWS
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            WHAT OUR CUSTOMERS SAY
          </h2>
          <p className="mt-3 text-base text-[#B9C7D9]">
            Real experiences from our valued customers.
          </p>
        </div>
      </div>

      {/* Full-Bleed Continuous Autoplay Carousel */}
      <div className="relative mt-10 md:mt-12">
        {/* Soft Left & Right Edge Gradients */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 sm:w-16 md:w-28 bg-gradient-to-r from-[#08152D] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 sm:w-16 md:w-28 bg-gradient-to-l from-[#08152D] to-transparent"
          aria-hidden="true"
        />

        <div
          className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onFocus={() => {
            isHoveredRef.current = true;
          }}
          onBlur={() => {
            isHoveredRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer Google reviews carousel"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-4 sm:gap-6 px-4 sm:px-6 will-change-transform"
          >
            {duplicatedReviews.map((item, idx) => {
              const isDuplicate = idx >= CUSTOMER_REVIEWS.length;
              return (
                <article
                  key={`${item.id}-${idx}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="glass-navy neon-border-hover flex w-[82vw] max-w-[320px] sm:w-[350px] sm:max-w-none lg:w-[390px] shrink-0 flex-col rounded-2xl p-5 sm:p-7"
                >
                  <ReviewCardContent review={item} />
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Carousel Controls & Google Reviews CTA */}
      <div className="relative mx-auto mt-8 max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => nudgeByCard(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00B7FF]/35 bg-[#050B1A] text-white hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            aria-label="Scroll reviews left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#00B7FF]/35 bg-[#050B1A] px-4 text-xs font-medium text-[#B9C7D9] hover:border-[#00E5FF] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            aria-label={isPlaying ? 'Pause review autoplay' : 'Play review autoplay'}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                <span>Autoplay</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => nudgeByCard(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00B7FF]/35 bg-[#050B1A] text-white hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            aria-label="Scroll reviews right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={BUSINESS_INFO.mapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-electric whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
          >
            <span>READ MORE GOOGLE REVIEWS</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function GoogleGMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function ReviewCardContent({ review }: { review: (typeof CUSTOMER_REVIEWS)[number] }) {
  const initials = review.customer
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-4">
          {typeof review.rating === 'number' ? (
            <div className="flex items-center gap-1" aria-label={`Rated ${review.rating} out of 5 stars`}>
              {Array.from({ length: review.rating }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-xs font-medium text-[#B9C7D9] tabular-nums">
                {review.rating}.0 / 5
              </span>
            </div>
          ) : (
            <span className="text-xs font-medium text-[#00E5FF]">{review.label}</span>
          )}

          <Quote className="h-5 w-5 text-[#00B7FF]/45" aria-hidden="true" />
        </div>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-white">
          &ldquo;{review.review}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#00B7FF]/15 pt-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00E5FF]/40 bg-gradient-to-br from-[#1677FF] to-[#00B7FF] font-display text-xs font-bold text-white shadow-[0_0_14px_-4px_rgba(0,183,255,0.65)]">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold text-white truncate">
              {review.customer}
            </p>
            <p className="text-xs text-[#B9C7D9] truncate">{review.label}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 text-xs font-medium text-[#B9C7D9]">
          <GoogleGMark />
          <span>Google</span>
        </div>
      </div>
    </div>
  );
}
