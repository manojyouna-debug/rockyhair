import { Gift, MessageCircle, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, OFFERS } from '../data/salonData';

function OfferIcon({ id }: { id: string }) {
  if (id === 'friends-referral') {
    return <Users className="h-6 w-6" aria-hidden="true" />;
  }
  if (id === 'seasonal-offers') {
    return <Sparkles className="h-6 w-6" aria-hidden="true" />;
  }
  return <Gift className="h-6 w-6" aria-hidden="true" />;
}

export function OffersSection() {
  return (
    <section
      id="offers"
      className="relative overflow-hidden border-y border-[#00B7FF]/12 bg-[#08152D]/60 py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-72 w-72 rounded-full bg-[#00B7FF]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            SALON PRIVILEGES
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            EXCLUSIVE GROOMING EXPERIENCES
          </h2>
          <p className="mt-3 text-base text-[#B9C7D9]">
            Connect with Rocky Hair Salon on WhatsApp to ask about ongoing salon grooming packages,
            referral perks, and seasonal availability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="neon-border-hover relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#10264A]/90 via-[#08152D]/95 to-[#050B1A] p-7"
            >
              {/* Subtle Radial Corner Highlight */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#00B7FF]/15 blur-2xl"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E5FF]/45 bg-[#050B1A]/85 text-[#00E5FF] shadow-[0_0_20px_-4px_rgba(0,183,255,0.5)]">
                    <OfferIcon id={offer.id} />
                  </div>
                  <span className="text-xs font-medium text-[#00E5FF]">{offer.accentLabel}</span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-wide text-white">
                  {offer.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#B9C7D9]">
                  {offer.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B9C7D9]">{offer.description}</p>
              </div>

              <div className="mt-7 border-t border-[#00B7FF]/15 pt-5">
                <a
                  href={buildWhatsAppUrl(offer.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold text-white btn-electric whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ENQUIRE ON WHATSAPP</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
