import { Award, CalendarCheck, ChevronRight, Scissors, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../data/salonData';
import { BarberHeroVideoBg } from './BarberHeroVideoBg';
import { SalonImage } from './SalonImage';

const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Rocky Hair Salon! I would like to book an appointment. Please share your available slots.'
);

const HERO_HIGHLIGHTS = [
  {
    title: 'Professional Hairdressers',
    subtitle: 'Skilled grooming & precision fade specialists',
    icon: Scissors,
  },
  {
    title: 'Premium Grooming Experience',
    subtitle: 'Modern tools in a refined dark-navy studio',
    icon: ShieldCheck,
  },
  {
    title: 'Customer Satisfaction',
    subtitle: 'Personalized attention for every single cut',
    icon: Award,
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050B1A] pt-8 pb-14 md:pt-12 md:pb-20"
    >
      {/* Short-Duration Looping Barber Equipment Video Background */}
      <BarberHeroVideoBg />

      {/* Subtle Ambient Blue Glows */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-[#1677FF]/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-16 h-[380px] w-[380px] rounded-full bg-[#00B7FF]/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Main Two-Column Hero Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Headline, Description, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-[#00E5FF]">
              <span>Men&apos;s Hair Salon in Sector 117, Mohali</span>
              <span aria-hidden="true" className="hidden md:inline text-[#00B7FF]/50">
                ·
              </span>
              <span className="hidden md:inline">
                Haircuts &amp; Styling in Sahibzada Ajit Singh Nagar
              </span>
            </div>

            <p className="font-display text-sm sm:text-base font-semibold tracking-[0.14em] text-[#B9C7D9] uppercase">
              LOOK SHARP. FEEL CONFIDENT.
            </p>

            <h1
              className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.75rem)' }}
            >
              YOUR STYLE. YOUR IDENTITY.{' '}
              <span className="bg-gradient-to-r from-[#1677FF] via-[#00B7FF] to-[#00E5FF] bg-clip-text text-transparent">
                YOUR CONFIDENCE.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#B9C7D9]">
              Experience professional haircuts, expert grooming, and premium styling at{' '}
              <strong className="font-bold text-[#00E5FF] drop-shadow-[0_0_12px_rgba(0,183,255,0.45)]">
                Rocky Hair Salon
              </strong>
              . Discover a fresh look with skilled hairdressers and personalized grooming services.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-electric whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>BOOK APPOINTMENT</span>
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#00B7FF]/40 bg-[#08152D]/80 px-6 py-3 text-sm font-semibold text-white hover:border-[#00E5FF] hover:bg-[#10264A]/70 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ChevronRight className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: High-Resolution Salon Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden rounded-2xl border border-[#00B7FF]/30 bg-[#08152D] shadow-[0_24px_60px_-15px_rgba(0,183,255,0.22)]">
              <SalonImage
                src="/src/assets/images/hero_signature_cut_1796720490281.jpg"
                alt="Stylish modern male fade haircut and beard grooming at Rocky Hair Salon"
                loading="eager"
                fallbackTitle="Rocky Hair Salon"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              {/* Dark Navy Contrast & Electric Blue Lighting Overlay */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050B1A]/80 via-[#050B1A]/15 to-[#1677FF]/15"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050B1A]/90 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs sm:text-sm text-[#B9C7D9]">
                <span className="font-medium text-white">Signature Men’s Grooming · Mohali</span>
                <span className="text-[#00E5FF]">Motiaz Royal Fame</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Three-Column Feature Highlights Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-navy neon-border-hover flex items-start gap-4 rounded-xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#00B7FF]/45 bg-[#050B1A]/80 text-[#00E5FF] shadow-[0_0_16px_-4px_rgba(0,183,255,0.45)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm leading-snug text-[#B9C7D9]">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
