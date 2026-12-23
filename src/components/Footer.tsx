import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, DEFAULT_WHATSAPP_URL, NAV_LINKS } from '../data/salonData';

export function Footer() {
  return (
    <footer className="border-t border-[#00B7FF]/25 bg-[#050B1A] pt-14 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left: Official Logo & Short Description */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoSrc}
                alt="Rocky Hair Salon logo"
                className="h-14 w-14 rounded-full object-contain shadow-[0_0_20px_-4px_rgba(0,183,255,0.45)]"
              />
              <span className="font-display text-lg font-bold tracking-wider text-white">
                ROCKY HAIR SALON
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B9C7D9]">
              Your style, your identity, your confidence. Experience professional grooming and
              modern hairstyles at Rocky Hair Salon.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Rocky Hair Salon on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#25D366]/40 bg-[#08152D] text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366]/15 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Rocky Hair Salon"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00B7FF]/35 bg-[#08152D] text-[#00E5FF] hover:border-[#00E5FF] hover:bg-[#10264A] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rocky Hair Salon on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00B7FF]/35 bg-[#08152D] text-[#00E5FF] hover:border-[#00E5FF] hover:bg-[#10264A] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Center: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.14em] text-white">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B9C7D9] hover:text-[#00E5FF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-[0.14em] text-white">
              CONTACT DETAILS
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#B9C7D9]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00E5FF] transition-colors leading-relaxed"
                >
                  {BUSINESS_INFO.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00E5FF] transition-colors tabular-nums"
                >
                  WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#00E5FF] transition-colors tabular-nums"
                >
                  Call: {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <ExternalLink className="h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00E5FF] transition-colors"
                >
                  Google Business Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#00B7FF]/15 pt-6 text-xs text-[#B9C7D9] sm:flex-row">
          <p>© 2026 Rocky Hair Salon. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_INFO.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00E5FF] transition-colors"
            >
              Google Business Profile
            </a>
            <span aria-hidden="true" className="text-[#00B7FF]/40">
              ·
            </span>
            <a
              href={BUSINESS_INFO.mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00E5FF] transition-colors"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
