import { BrandIntroSection } from './components/BrandIntroSection';
import { DeliverySection } from './components/DeliverySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { VisitSection } from './components/VisitSection';
import { WhyNeruSection } from './components/WhyNeruSection';
import { useScrollReveal } from './hooks/useReveal';

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-alabaster text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-alabaster"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <SignatureDishesSection />
        <BrandIntroSection />
        <MenuSection />
        <GallerySection />
        <WhyNeruSection />
        <VisitSection />
        <DeliverySection />
      </main>

      <Footer />
    </div>
  );
}
