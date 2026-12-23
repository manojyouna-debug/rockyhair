import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SalonImage } from './SalonImage';

interface TransformationItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'haircut-transformation',
    tag: '01 · Haircut Result',
    title: 'Modern Skin Fade & Textured Crop',
    subtitle:
      'Overgrown uneven hair reshaped into a crisp mid-skin fade with natural textured volume and clean hairline detailing.',
    beforeImage: '/src/assets/images/before_indian_haircut_1796727693474.jpg',
    beforeAlt: 'Indian male client before haircut with overgrown hair at Rocky Hair Salon',
    afterImage: '/src/assets/images/after_indian_haircut_1796727692665.jpg',
    afterAlt: 'Indian male client after sharp skin fade haircut at Rocky Hair Salon',
  },
  {
    id: 'beard-transformation',
    tag: '02 · Beard Styling Result',
    title: 'Razor-Sharp Cheek Line & Beard Sculpting',
    subtitle:
      'Unruly facial growth transformed into a balanced, dense Punjabi beard with clean cheek and jawline contours.',
    beforeImage: '/src/assets/images/before_beard_untrimmed_1796728019069.jpg',
    beforeAlt: 'Indian male client before beard trimming and cheek line shaping',
    afterImage: '/src/assets/images/after_indian_beard_1796727693435.jpg',
    afterAlt: 'Indian male client after precision beard sculpting and line-up',
  },
];

function BeforeAfterCard({ item }: { item: TransformationItem }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(100, Math.max(0, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <article className="glass-navy neon-border-hover flex flex-col overflow-hidden rounded-2xl">
      {/* Interactive Before / After Comparison Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#050B1A] cursor-ew-resize"
      >
        {/* AFTER Image (Full Base Layer) */}
        <SalonImage
          src={item.afterImage}
          alt={item.afterAlt}
          fallbackTitle={`${item.title} After`}
          className="h-full w-full object-cover object-center pointer-events-none"
        />

        {/* BEFORE Image (Clipped Overlay Layer) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <SalonImage
            src={item.beforeImage}
            alt={item.beforeAlt}
            fallbackTitle={`${item.title} Before`}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Subtle Bottom Contrast Scrim */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050B1A]/80 to-transparent"
          aria-hidden="true"
        />

        {/* Corner Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/20 bg-[#050B1A]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#B9C7D9] backdrop-blur-md">
          BEFORE
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md border border-[#00E5FF]/50 bg-[#050B1A]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#00E5FF] backdrop-blur-md">
          AFTER
        </span>

        {/* Vertical Neon Split Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.95)]"
          style={{ left: `${sliderPos}%` }}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#00E5FF] bg-[#050B1A]/95 text-[#00E5FF] shadow-[0_0_20px_rgba(0,183,255,0.8)]">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible Range Input for Keyboard Users */}
        <input
          type="range"
          min={0}
          max={100}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="sr-only"
        />
      </div>

      {/* Card Body & Quick Compare Presets */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-wide text-[#00E5FF]">{item.tag}</span>

            {/* Quick 1-Tap View Buttons */}
            <div className="flex items-center gap-1 rounded-lg border border-[#00B7FF]/20 bg-[#050B1A]/80 p-1">
              <button
                type="button"
                onClick={() => setSliderPos(88)}
                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  sliderPos >= 75 ? 'bg-[#10264A] text-white' : 'text-[#B9C7D9] hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(50)}
                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  sliderPos > 25 && sliderPos < 75
                    ? 'bg-[#1677FF]/40 text-[#00E5FF]'
                    : 'text-[#B9C7D9] hover:text-white'
                }`}
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(12)}
                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  sliderPos <= 25 ? 'bg-[#10264A] text-[#00E5FF]' : 'text-[#B9C7D9] hover:text-white'
                }`}
              >
                After
              </button>
            </div>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#B9C7D9]">{item.subtitle}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#00B7FF]/15 pt-4">
          <span className="text-xs text-[#B9C7D9]">Drag slider to compare</span>
        </div>
      </div>
    </article>
  );
}

export function TransformationsSection() {
  return (
    <section
      id="transformations"
      className="relative overflow-hidden bg-[#050B1A] py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-72 w-72 rounded-full bg-[#1677FF]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            REAL GROOMING RESULTS
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            BEFORE &amp; AFTER TRANSFORMATIONS
          </h2>
          <p className="mt-3 text-base text-[#B9C7D9]">
            Slide across each result to see the precision of our Indian men&apos;s haircuts and
            beard styling at Rocky Hair Salon.
          </p>
        </div>

        {/* Full-Width Stacked on Mobile (< md), Side-by-Side on Desktop (>= md) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
          {TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
