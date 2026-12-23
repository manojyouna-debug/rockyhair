import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Crown,
  Droplets,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Waves,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, SERVICES, ServiceItem } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onBookService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'scissors':
      return <Scissors className="h-5 w-5" aria-hidden="true" />;
    case 'beard':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M7 4h10v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4Z" />
          <path d="M9 10v8a3 3 0 0 0 6 0v-8" />
          <path d="M10 4v2" />
          <path d="M14 4v2" />
        </svg>
      );
    case 'crown':
      return <Crown className="h-5 w-5" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="h-5 w-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case 'waves':
      return <Waves className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    if (!showAllModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowAllModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showAllModal]);

  return (
    <section id="services" className="relative bg-[#050B1A] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            GROOMING MENU
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            OUR SERVICES
          </h2>
          <p className="mt-3 text-base text-[#B9C7D9]">
            Precision haircuts, beard sculpting, and personal care designed for modern men in
            Sector 117, Mohali.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-navy neon-border-hover flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Photo Header */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#08152D]">
                <SalonImage
                  src={service.image}
                  alt={service.alt}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08152D] via-[#050B1A]/20 to-transparent"
                  aria-hidden="true"
                />
                {/* Neon Blue Service Icon */}
                <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5FF]/50 bg-[#050B1A]/90 text-[#00E5FF] shadow-[0_0_20px_-4px_rgba(0,183,255,0.65)]">
                  <ServiceIcon name={service.iconName} />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B9C7D9]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#00B7FF]/15 pt-4">
                  <span className="text-xs font-medium text-[#B9C7D9]">Contact for Pricing</span>
                  <button
                    type="button"
                    onClick={() => onBookService(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white btn-electric whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                  >
                    <span>BOOK NOW</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Services Action */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#00B7FF]/45 bg-[#08152D]/90 px-7 py-3 text-sm font-semibold text-white hover:border-[#00E5FF] hover:bg-[#10264A] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
          >
            <span>VIEW ALL SERVICES</span>
            <ArrowRight className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Full Service Directory Modal */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B1A]/85 backdrop-blur-md p-4"
            onClick={() => setShowAllModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-services-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#00B7FF]/35 bg-[#08152D] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#00B7FF]/15 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#00E5FF]">
                    ROCKY HAIR SALON
                  </p>
                  <h3
                    id="all-services-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white"
                  >
                    All Grooming Services
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00B7FF]/30 bg-[#050B1A] text-white hover:border-[#00E5FF] cursor-pointer"
                  aria-label="Close services overview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 divide-y divide-[#00B7FF]/15">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00B7FF]/35 bg-[#050B1A] text-[#00E5FF]">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-white">
                          {service.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#B9C7D9]">{service.detailNote}</p>
                        <p className="mt-1 text-xs text-[#00E5FF]">Contact for Pricing</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Rocky Hair Salon! I would like to enquire about ${service.title} pricing and availability.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#25D366]/45 bg-[#25D366]/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                        <span>Enquire</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAllModal(false);
                          onBookService(service.title);
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white btn-electric cursor-pointer whitespace-nowrap"
                      >
                        <span>Book</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
