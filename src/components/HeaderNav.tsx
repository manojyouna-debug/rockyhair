import { useEffect, useState } from 'react';
import { CalendarCheck, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO, DEFAULT_WHATSAPP_URL, NAV_LINKS } from '../data/salonData';

interface HeaderNavProps {
  activeSection: string;
}

export function HeaderNav({ activeSection }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#050B1A]/94 backdrop-blur-2xl border-b border-[#00B7FF]/25 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.85)]'
          : 'bg-[#050B1A]/85 backdrop-blur-xl border-b border-[#00B7FF]/15'
      }`}
    >
      {/* Desktop Top Contact Bar */}
      <div className="hidden lg:block border-b border-[#00B7FF]/10 bg-[#08152D]/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-[#B9C7D9]">
          <a
            href={BUSINESS_INFO.mapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors whitespace-nowrap"
          >
            <MapPin className="h-3.5 w-3.5 text-[#00B7FF]" aria-hidden="true" />
            <span>{BUSINESS_INFO.shortAddress}</span>
          </a>
          <div className="flex items-center gap-6">
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
            </a>
            <span className="text-[#00B7FF]/30" aria-hidden="true">
              |
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#00B7FF]" aria-hidden="true" />
              <span className="tabular-nums">Call: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Row */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#050B1A]/80 via-[#08152D]/75 to-[#050B1A]/80">
        {/* Subtle Center Electric Spotlight */}
        <div
          className="pointer-events-none absolute inset-x-1/4 -top-12 h-24 rounded-full bg-[#00B7FF]/12 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex h-16 md:h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Official Rocky Hair Salon Logo with Neon Halo */}
          <a
            href="#home"
            className="group flex items-center gap-3 shrink-0 rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            aria-label="Rocky Hair Salon Home"
          >
            <span className="relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full p-0.5 ring-1 ring-[#00B7FF]/50 bg-[#050B1A] shadow-[0_0_20px_-4px_rgba(0,183,255,0.55)] transition-all duration-200 group-hover:scale-105 group-hover:ring-[#00E5FF] group-hover:shadow-[0_0_26px_rgba(0,229,255,0.75)]">
              <img
                src={BUSINESS_INFO.logoSrc}
                alt="Rocky Hair Salon official logo"
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <span className="font-display text-sm sm:text-base md:text-lg font-extrabold tracking-wider text-white whitespace-nowrap">
              ROCKY{' '}
              <span className="bg-gradient-to-r from-[#00B7FF] to-[#00E5FF] bg-clip-text text-transparent">
                HAIR SALON
              </span>
            </span>
          </a>

          {/* Center: Sleek Glassmorphism Navigation Rail */}
          <nav
            className="hidden lg:flex items-center gap-1 rounded-xl border border-[#00B7FF]/22 bg-[#050B1A]/70 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_-15px_rgba(0,183,255,0.3)] backdrop-blur-md"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isActive ? 'text-white' : 'text-[#B9C7D9] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-[#00E5FF]/45 bg-gradient-to-r from-[#1677FF]/30 via-[#00B7FF]/22 to-[#00E5FF]/18 shadow-[0_0_18px_-4px_rgba(0,229,255,0.5)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Glowing Sheen CTA + Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#booking"
              className="group/cta relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-xl border border-[#00E5FF]/45 px-5 py-2.5 text-xs md:text-sm font-semibold text-white btn-electric whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <span
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover/cta:translate-x-[320%]"
                aria-hidden="true"
              />
              <CalendarCheck className="relative h-4 w-4" aria-hidden="true" />
              <span className="relative">BOOK AN APPOINTMENT</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#00B7FF]/40 bg-[#08152D]/90 text-[#00E5FF] shadow-[0_0_16px_-6px_rgba(0,183,255,0.5)] hover:border-[#00E5FF] hover:bg-[#10264A] transition-colors"
              aria-label={`Call Rocky Hair Salon ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#00B7FF]/35 bg-[#08152D]/90 text-white shadow-[0_0_16px_-6px_rgba(0,183,255,0.35)] hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Neon Beam */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#1677FF] via-[#00B7FF] to-[#00E5FF] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </div>

      {/* Smooth Animated Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#00B7FF]/20 bg-[#08152D]/98 backdrop-blur-xl px-4 pb-6 pt-3 shadow-2xl"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#10264A] text-[#00E5FF] border border-[#00B7FF]/35'
                        : 'text-[#B9C7D9] hover:bg-[#10264A]/60 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#00B7FF]/15 pt-4">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 bg-[#25D366]/10 px-4 text-sm font-medium text-white hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#00B7FF]/35 bg-[#10264A]/60 px-4 text-sm font-medium text-white hover:bg-[#10264A] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                <span>Call: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href="#booking"
                onClick={handleLinkClick}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white btn-electric"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>BOOK AN APPOINTMENT</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
