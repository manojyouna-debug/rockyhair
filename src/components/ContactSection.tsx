import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, Maximize2, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, DEFAULT_WHATSAPP_URL } from '../data/salonData';
import { SalonImage } from './SalonImage';

const SALON_ORIGINAL_PHOTOS = [
  {
    id: 'storefront',
    src: '/assets/aistudio/unnamed__1__c667bdd8.webp',
    title: 'Rocky Hair Salon Storefront',
    caption: 'Sco 40, Chajju Majra Road, Sector 117, Mohali',
    alt: 'Original exterior storefront photo of Rocky Hair Salon at Sco 40, Chajju Majra Road, Sector 117, Mohali',
  },
  {
    id: 'interior',
    src: '/assets/aistudio/unnamed_f0a52400.webp',
    title: 'Inside Our Sector 117 Salon',
    caption: 'Grooming stations, illuminated mirrors & wash lounge',
    alt: 'Original interior photo of Rocky Hair Salon showing black barber chairs, lit mirrors, and shampoo wash station',
  },
];

export function ContactSection() {
  const [previewPhoto, setPreviewPhoto] = useState<(typeof SALON_ORIGINAL_PHOTOS)[number] | null>(
    null
  );

  useEffect(() => {
    if (!previewPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewPhoto]);

  return (
    <section id="contact" className="relative bg-[#050B1A] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            LOCATION &amp; CONTACT
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            VISIT ROCKY HAIR SALON
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Address & Direct Contact Details */}
          <div className="glass-navy neon-border-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-wide text-white">
                {BUSINESS_INFO.name}
              </h3>

              <div className="mt-6 space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00B7FF]/40 bg-[#050B1A] text-[#00E5FF]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#00E5FF]">ADDRESS</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#B9C7D9]">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#25D366]/40 bg-[#050B1A] text-[#25D366]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#00E5FF]">WHATSAPP</p>
                    <a
                      href={DEFAULT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-base font-semibold text-white hover:text-[#00E5FF] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                {/* Call */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00B7FF]/40 bg-[#050B1A] text-[#00E5FF]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#00E5FF]">CALL</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-white hover:text-[#00E5FF] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3 border-t border-[#00B7FF]/15 pt-6">
              <a
                href={BUSINESS_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-electric whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>GET DIRECTIONS</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#25D366]/45 bg-[#25D366]/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#00B7FF]/40 bg-[#10264A]/60 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:border-[#00E5FF] hover:bg-[#10264A] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                  <span>Call Salon</span>
                </a>
              </div>

              <a
                href={BUSINESS_INFO.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#00B7FF]/30 bg-[#050B1A]/75 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#B9C7D9] hover:border-[#00E5FF] hover:text-white transition-colors whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                <span>View Google Business Profile</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-[#00B7FF]/30 bg-[#08152D] shadow-[0_20px_50px_-15px_rgba(0,183,255,0.2)]">
              <iframe
                title="Rocky Hair Salon location on Google Maps"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[340px] sm:min-h-[420px] w-full border-0"
              />
              <a
                href={BUSINESS_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3.5 right-3.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#00B7FF]/45 bg-[#050B1A]/90 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Original Client Storefront & Interior Photos */}
        <div className="mt-10">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-[#00E5FF]">
                REAL SALON PHOTOS
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                Storefront &amp; Grooming Lounge
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#B9C7D9]">
              Spot our Sector 117 signboard and step inside our grooming stations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SALON_ORIGINAL_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPreviewPhoto(photo)}
                className="group neon-border-hover relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#08152D] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                aria-label={`View full size photo: ${photo.title}`}
              >
                <SalonImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1A]/90 via-[#050B1A]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#00B7FF]/40 bg-[#050B1A]/80 text-[#00E5FF] transition-colors group-hover:border-[#00E5FF]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg font-bold text-white">{photo.title}</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#B9C7D9]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Original Photo Lightbox */}
      {previewPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B1A]/92 backdrop-blur-md p-4"
          onClick={() => setPreviewPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.title}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#00B7FF]/40 bg-[#08152D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewPhoto(null)}
              className="absolute right-3.5 top-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#00B7FF]/40 bg-[#050B1A]/85 text-white hover:border-[#00E5FF] cursor-pointer"
              aria-label="Close photo preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex max-h-[75vh] w-full items-center justify-center bg-[#050B1A]">
              <SalonImage
                src={previewPhoto.src}
                alt={previewPhoto.alt}
                fallbackTitle={previewPhoto.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h4 className="font-display text-xl font-bold text-white">{previewPhoto.title}</h4>
              <p className="mt-1 text-sm text-[#B9C7D9]">{previewPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
