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

      {/* SECTION 10: Customer Testimonials (Hidden until verified authentic reviews are provided) */}

      {/* SECTION 11: Contact & Enquiry */}
      <ContactSection />

      {/* SECTION 12: Footer */}
      <Footer />

      {/* Product Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default App;
