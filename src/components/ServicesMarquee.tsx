import { ArrowUpRight, Crown, Droplets, Scissors, ShieldCheck, Waves } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface ServicesMarqueeProps {
  onBookService: (serviceTitle: string) => void;
}

function MarqueeServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'scissors':
      return <Scissors className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'beard':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M7 4h10v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4Z" />
          <path d="M9 10v8a3 3 0 0 0 6 0v-8" />
        </svg>
      );
    case 'crown':
      return <Crown className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'waves':
      return <Waves className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export function ServicesMarquee({ onBookService }: ServicesMarqueeProps) {
  // Duplicate items twice so translateX(-50%) loops seamlessly with zero gap
  const trackItems = [...SERVICES, ...SERVICES];

  return (
    <section
      aria-label="Featured salon services"
      className="relative overflow-hidden border-y border-[#00B7FF]/20 bg-[#08152D]/90 py-4 sm:py-5"
    >
      {/* Subtle Top & Bottom Electric Highlight Line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#1677FF]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Left & Right Edge Fade Masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#050B1A] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#050B1A] to-transparent"
        aria-hidden="true"
      />

      {/* Continuous Looping Marquee Track (pauses on hover/focus) */}
      <div className="group flex overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-4 will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {trackItems.map((service, index) => {
            const isDuplicate = index >= SERVICES.length;
            return (
              <button
                key={`${service.id}-${index}`}
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate ? true : undefined}
                onClick={() => onBookService(service.title)}
                className="flex w-[268px] sm:w-[300px] shrink-0 items-center gap-3.5 rounded-xl border border-[#00B7FF]/20 bg-[#050B1A]/85 p-2.5 pr-3.5 text-left transition-all duration-200 hover:border-[#00E5FF]/70 hover:bg-[#10264A]/70 hover:shadow-[0_0_24px_-8px_rgba(0,229,255,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#00B7FF]/25 bg-[#08152D]">
                  <SalonImage
                    src={service.image}
                    alt={isDuplicate ? '' : service.alt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[#00E5FF]">
                    <MarqueeServiceIcon name={service.iconName} />
                    <span className="font-display text-sm font-bold tracking-wide text-white truncate">
                      {service.title}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#B9C7D9] truncate">{service.description}</p>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00B7FF]/25 bg-[#08152D] text-[#00E5FF]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
