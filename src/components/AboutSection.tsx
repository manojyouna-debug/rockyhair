import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SalonImage } from './SalonImage';

const ABOUT_HIGHLIGHTS = [
  'Professional Hair Styling',
  'Modern Haircut Trends',
  'Attention to Detail',
  'Comfortable Salon Experience',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#00B7FF]/12 bg-[#08152D]/65 py-16 md:py-24"
    >
      {/* Subtle Blue Accent Glow */}
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#1677FF]/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Barber Working Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-[#00B7FF]/25 bg-[#050B1A]">
              <SalonImage
                src="/src/assets/images/about_punjabi_barber_1796721298171.jpg"
                alt="Punjabi male barber working on a client's hairstyle at Rocky Hair Salon"
                fallbackTitle="Rocky Hair Salon Craft"
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1A]/75 via-transparent to-[#00B7FF]/10"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Right Column: Brand Story & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
              ABOUT ROCKY HAIR SALON
            </p>

            <h2
              className="mt-3 font-display font-bold tracking-tight text-white [text-wrap:balance] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              WHERE STYLE MEETS PERFECTION
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#B9C7D9]">
              At Rocky Hair Salon, we believe that a great hairstyle is more than just a haircut.
              It&apos;s an expression of personality and confidence. Our focus is on professional
              grooming, modern hairstyles, attention to detail, and making every customer feel
              their best.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-3 rounded-xl border border-[#00B7FF]/20 bg-[#050B1A]/65 px-4 py-3.5"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                  <span className="text-sm font-medium text-white">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#services"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-electric whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <span>DISCOVER OUR SERVICES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
