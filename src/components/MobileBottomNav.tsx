import { CalendarCheck, Home, Image, MapPin, Phone, Scissors } from 'lucide-react';
import { BUSINESS_INFO, DEFAULT_WHATSAPP_URL } from '../data/salonData';

interface MobileBottomNavProps {
  activeSection: string;
}

const BOTTOM_TABS = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'services', label: 'Services', href: '#services', icon: Scissors },
  { id: 'booking', label: 'Book', href: '#booking', icon: CalendarCheck },
  { id: 'gallery', label: 'Gallery', href: '#gallery', icon: Image },
  { id: 'contact', label: 'Contact', href: '#contact', icon: MapPin },
];

export function MobileBottomNav({ activeSection }: MobileBottomNavProps) {
  return (
    <>
      {/* Floating Action Stack: Mobile Call Now + Global WhatsApp Button */}
      <div className="fixed bottom-20 right-3.5 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        {/* Mobile-only Floating Call Now Button */}
        <a
          href={BUSINESS_INFO.phoneHref}
          aria-label={`Call Rocky Hair Salon ${BUSINESS_INFO.phoneDisplay}`}
          className="flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#00E5FF]/60 bg-[#08152D]/95 text-[#00E5FF] shadow-[0_8px_24px_rgba(0,183,255,0.35)] backdrop-blur-md active:scale-95 transition-transform"
        >
          <Phone className="h-4.5 w-4.5" aria-hidden="true" />
        </a>

        {/* Global Floating WhatsApp Button with Tooltip & Pulse */}
        <div className="group relative flex items-center">
          <span
            role="tooltip"
            className="pointer-events-none mr-2.5 hidden sm:inline-block rounded-lg border border-[#00B7FF]/30 bg-[#08152D]/95 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap"
          >
            Chat With Us
          </span>
          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat With Us on WhatsApp"
            title="Chat With Us"
            className="relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
          >
            {/* Subtle Pulse Ring */}
            <span
              className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping"
              style={{ animationDuration: '2.6s' }}
              aria-hidden="true"
            />
            {/* Official WhatsApp Glyph */}
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              className="relative h-6 w-6 md:h-7 md:w-7"
              aria-hidden="true"
            >
              <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.7A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.62c-2.06 0-4.08-.56-5.84-1.62l-.42-.25-3.96 1.01 1.06-3.86-.27-.44A10.56 10.56 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62Zm5.81-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.79.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* App-Style Fixed Bottom Navigation Bar (Mobile Only) */}
      <nav
        aria-label="Mobile app navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#00B7FF]/25 bg-[#050B1A]/95 backdrop-blur-xl pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.65)]"
      >
        <div className="grid h-[60px] grid-cols-5 items-center px-1">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            const isBookTab = tab.id === 'booking';
            return (
              <a
                key={tab.id}
                href={tab.href}
                className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 transition-colors ${
                  isActive
                    ? 'text-[#00E5FF]'
                    : isBookTab
                      ? 'text-white'
                      : 'text-[#B9C7D9] hover:text-white'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#1677FF] to-[#00E5FF]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`flex items-center justify-center rounded-lg transition-colors ${
                    isBookTab && !isActive
                      ? 'h-7 w-7 bg-gradient-to-r from-[#1677FF] to-[#00B7FF] text-white shadow-[0_0_12px_rgba(0,183,255,0.5)]'
                      : ''
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-tight leading-none">
                  {tab.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
