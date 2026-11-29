import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntro } from './components/BrandIntro';
import { TeaCollection } from './components/TeaCollection';
import { GardenToCup } from './components/GardenToCup';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ArtOfBrewing } from './components/ArtOfBrewing';
import { BrandStory } from './components/BrandStory';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { Product } from './types';

export const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-[#09291E] font-sans antialiased text-[#25251F] selection:bg-[#C7A45B] selection:text-[#09291E]">
      {/* SECTION 01: Navigation Bar */}
      <Navbar />

      {/* SECTION 02: Cinematic Hero Section with Scroll Frame Animation */}
      <HeroSection />

      {/* SECTION 03: Brand Introduction */}
      <BrandIntro />

      {/* SECTION 04: Our Tea Collection */}
      <TeaCollection onSelectProduct={(prod) => setSelectedProduct(prod)} />

      {/* SECTION 05: From Garden to Your Cup */}
      <GardenToCup />

      {/* SECTION 06: Why Choose Odisha Tea Corporation */}
      <WhyChooseUs />

      {/* SECTION 07: The Art of Brewing */}
      <ArtOfBrewing />

      {/* SECTION 08: Our Brand Story */}
      <BrandStory />

      {/* SECTION 09: Tea Experience Gallery */}
      <Gallery />

      {/* SECTION 10: Customer Testimonials */}
      <Testimonials />

      {/* SECTION 11: Contact & Enquiry */}
      <ContactSection />

      {/* SECTION 12: Footer */}
      <Footer />

      {/* Product Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Floating WhatsApp Quick-Action Pill for Mobile & Tablet */}
      <div className="fixed bottom-5 right-5 z-40 sm:hidden">
        <button
          onClick={() => {
            const text = encodeURIComponent('Hello Odisha Tea Corporation, I would like to enquire about your tea products.');
            window.open(`https://wa.me/?text=${text}`, '_blank');
          }}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white font-sans text-xs font-bold shadow-2xl shadow-black/60 active:scale-95 transition-all border border-white/20"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
          </svg>
          <span>WhatsApp</span>
        </button>
      </div>
    </div>
  );
};

export default App;
