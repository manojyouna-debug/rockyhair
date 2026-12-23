import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  GALLERY_ITEMS,
  GalleryItem,
} from '../data/salonData';
import { SalonImage } from './SalonImage';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Haircuts',
  'Beard & Care',
  'Salon Craft',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const activePhoto = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <section id="gallery" className="relative bg-[#050B1A] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
              FRESH CUTS. SHARP STYLES. PERFECT LOOKS.
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              OUR STYLE GALLERY
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#00B7FF]/20 bg-[#08152D] p-1.5"
            role="tablist"
            aria-label="Filter hairstyle gallery"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#1677FF] to-[#00B7FF] text-white shadow-sm'
                      : 'text-[#B9C7D9] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            const spanClass =
              activeCategory === 'All' && item.featured
                ? 'sm:col-span-2 aspect-[16/10]'
                : 'aspect-[4/3]';
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedIndex(idx)}
                className={`group neon-border-hover relative overflow-hidden rounded-2xl bg-[#08152D] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${spanClass}`}
                aria-label={`Open ${item.title} in gallery lightbox`}
              >
                <SalonImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1A]/90 via-[#050B1A]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#00B7FF]/35 bg-[#050B1A]/75 text-white opacity-85 transition-opacity group-hover:opacity-100 group-hover:border-[#00E5FF]">
                  <Maximize2 className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-xs font-medium text-[#00E5FF]">{item.category}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#B9C7D9] line-clamp-1">{item.caption}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Real Google Maps Salon Photos Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-[#B9C7D9]">
          {BUSINESS_INFO.mapsPhotoLinks.map((photoLink) => (
            <a
              key={photoLink.url}
              href={photoLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#00B7FF]/25 bg-[#08152D]/80 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors"
            >
              <span>{photoLink.label}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B1A]/92 backdrop-blur-md p-4"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#00B7FF]/40 bg-[#08152D] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-3.5 top-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#00B7FF]/40 bg-[#050B1A]/85 text-white hover:border-[#00E5FF] cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#050B1A]">
                <SalonImage
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  fallbackTitle={activePhoto.title}
                  className="h-full w-full object-cover"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#00B7FF]/40 bg-[#050B1A]/80 text-white hover:border-[#00E5FF] cursor-pointer"
                      aria-label="Previous style photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % visibleItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#00B7FF]/40 bg-[#050B1A]/80 text-white hover:border-[#00E5FF] cursor-pointer"
                      aria-label="Next style photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <span className="text-xs font-medium text-[#00E5FF]">
                    {activePhoto.category} · {selectedIndex + 1} / {visibleItems.length}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B9C7D9]">{activePhoto.caption}</p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Rocky Hair Salon! I liked the "${activePhoto.title}" style from your gallery and would like to book an appointment.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold text-white btn-electric whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book This Style</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
