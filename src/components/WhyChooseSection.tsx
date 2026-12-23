import { Award, HeartHandshake, Layers, MapPin, Scissors } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS } from '../data/salonData';

function FeatureIcon({ name }: { name: (typeof WHY_CHOOSE_ITEMS)[number]['icon'] }) {
  switch (name) {
    case 'scissors':
      return <Scissors className="h-6 w-6" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-6 w-6" aria-hidden="true" />;
    case 'award':
      return <Award className="h-6 w-6" aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className="h-6 w-6" aria-hidden="true" />;
    case 'mappin':
      return <MapPin className="h-6 w-6" aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section id="why-us" className="relative bg-[#050B1A] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#00E5FF]">
            WHY CHOOSE ROCKY HAIR SALON
          </p>
          <h2
            className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            YOUR LOOK DESERVES THE BEST.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-navy neon-border-hover flex flex-col items-center rounded-2xl p-6 text-center hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#00B7FF]/45 bg-[#10264A]/70 text-[#00E5FF] shadow-[0_0_24px_-6px_rgba(0,183,255,0.55)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#00E5FF]">
                <FeatureIcon name={item.icon} />
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B9C7D9]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
