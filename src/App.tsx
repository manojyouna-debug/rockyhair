import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OffersSection } from './components/OffersSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesMarquee } from './components/ServicesMarquee';
import { ServicesSection } from './components/ServicesSection';
import { TransformationsSection } from './components/TransformationsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

const OBSERVED_SECTION_IDS = ['home', 'about', 'services', 'gallery', 'reviews', 'booking', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState('HAIRCUT');

  useEffect(() => {
    const origin = window.location.origin;
    const currentUrl = origin + window.location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && canonical.getAttribute('href')?.startsWith('/')) {
      canonical.setAttribute('href', currentUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && ogUrl.getAttribute('content')?.startsWith('/')) {
      ogUrl.setAttribute('content', currentUrl);
    }
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && ogImage.getAttribute('content')?.startsWith('/')) {
      ogImage.setAttribute('content', `${origin}/og-image.jpg`);
    }
    const ogImageSecure = document.querySelector('meta[property="og:image:secure_url"]');
    if (ogImageSecure && ogImageSecure.getAttribute('content')?.startsWith('/')) {
      ogImageSecure.setAttribute('content', `${origin}/og-image.jpg`);
    }
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage && twitterImage.getAttribute('content')?.startsWith('/')) {
      twitterImage.setAttribute('content', `${origin}/og-image.jpg`);
    }
  }, []);

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050B1A] text-white">
      <HeaderNav activeSection={activeSection} />

      <main>
        <HeroSection />
        <ServicesMarquee onBookService={handleBookService} />
        <TransformationsSection />
        <AboutSection />
        <ServicesSection onBookService={handleBookService} />
        <OffersSection />
        <GallerySection />
        <ReviewsSection />
        <WhyChooseSection />
        <BookingSection selectedService={selectedService} />
        <ContactSection />
      </main>

      <Footer />
      <MobileBottomNav activeSection={activeSection} />
    </div>
  );
}
