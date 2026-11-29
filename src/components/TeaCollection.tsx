import React from 'react';
import { Product } from '../types';

interface TeaCollectionProps {
  onSelectProduct: (product: Product) => void;
}

export const PRODUCTS: Product[] = [
  {
    id: 'darjeeling-tea-pouch',
    name: 'Darjeeling Tea',
    subtitle: 'The Healthy Life Style',
    badge: 'Classic Pouch',
    description: 'Distinctive muscatel character with delicate floral aroma and a shimmering amber liquor. Sourced from high-altitude slopes to deliver an authentic, uplifting tea experience.',
    weight: '250g Vacuum Pouch',
    image: 'images/darjeeling-tea.png',
    tastingNotes: ['Muscatel Grape', 'Wild Mountain Honey', 'Delicate Citrus'],
    brewing: {
      temp: '90°C - 95°C',
      time: '3 - 4 Minutes',
      amount: '2.5g (1 tsp) / 200ml',
    },
    features: [
      'Original Odisha Tea Corporation packaging',
      'Whole leaf orthodox processing',
      'Rich in natural antioxidants',
      'No artificial flavorings or colors'
    ]
  },
  {
    id: 'darjeeling-tea-tin',
    name: 'Darjeeling Tea — Tin Caddy',
    subtitle: 'The Healthy Life Style',
    badge: '100% Natural Tin',
    description: 'Signature orthodox whole-leaf tea sealed in a luxury vintage metal caddy with airtight protection. Features the classic tea garden illustration and preserves precious aromatic oils.',
    weight: 'Premium Metal Caddy',
    image: 'images/darjeeling-tea-tin.png',
    tastingNotes: ['Fresh Spring Flush', 'Rich Muscatel', 'Warm Amber Undertone'],
    brewing: {
      temp: '90°C - 95°C',
      time: '3 - 4 Minutes',
      amount: '2.5g / 200ml',
    },
    features: [
      'Authentic Odisha Tea Corporation tin container',
      '100% natural orthodox ingredients',
      'Airtight seal preserving essential aroma oils',
      'Perfect for gifts and tea connoisseurs'
    ]
  }
];

export const TeaCollection: React.FC<TeaCollectionProps> = ({ onSelectProduct }) => {
  const handleWhatsApp = (productName: string) => {
    const text = encodeURIComponent(`Hello Odisha Tea Corporation, I would like to enquire about purchasing ${productName}. Please share availability and details.`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="collection" className="py-24 sm:py-32 bg-[#FAF7F2] text-[#25251F] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
              Pure Curations
            </span>
            <span className="w-6 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] tracking-tight mb-4">
            Discover Our Tea Collection
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#C7A45B]">
            Find your perfect cup.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-[#C7A45B]/20 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:border-[#C7A45B] group"
            >
              {/* Product Visual Area */}
              <div className="relative bg-gradient-to-b from-[#F7F1E5] to-[#E9DCC5]/40 p-8 sm:p-12 flex items-center justify-center min-h-[360px] overflow-hidden">
                {/* Badge */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#123B2A] text-[#E5C77A] text-[10px] font-sans font-semibold uppercase tracking-[0.2em] shadow-sm">
                    {product.badge}
                  </span>
                </div>

                {/* Weight Tag */}
                <div className="absolute top-5 right-5 z-10">
                  <span className="text-[11px] font-sans font-medium text-[#25251F]/70 tracking-wider">
                    {product.weight}
                  </span>
                </div>

                {/* Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-[280px] w-auto object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-xl"
                  loading="lazy"
                />
              </div>

              {/* Product Info */}
              <div className="p-8 sm:p-10 flex flex-col flex-1 justify-between bg-white">
                <div>
                  <div className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#C7A45B] font-semibold mb-1">
                    {product.subtitle}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#123B2A] mb-3">
                    {product.name}
                  </h3>
                  <p className="font-sans text-sm text-[#25251F]/80 leading-relaxed font-light mb-6">
                    {product.description}
                  </p>

                  {/* Tasting Notes Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1 rounded-full bg-[#F7F1E5] text-[#123B2A] text-[11px] font-sans font-medium border border-[#C7A45B]/30"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-[#C7A45B]/20">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="py-3 px-4 rounded-full border border-[#123B2A] text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F1E5] text-xs font-sans font-bold uppercase tracking-[0.15em] transition-all duration-300 text-center"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => handleWhatsApp(product.name)}
                    className="py-3 px-4 rounded-full bg-[#123B2A] hover:bg-[#09291E] text-[#F7F1E5] text-xs font-sans font-bold uppercase tracking-[0.15em] transition-all duration-300 text-center flex items-center justify-center gap-2 group/btn shadow-md shadow-[#123B2A]/20"
                  >
                    <span>WhatsApp</span>
                    <span className="text-[#E5C77A] group-hover/btn:translate-x-0.5 transition-transform">→</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Note on Authenticity */}
        <div className="mt-12 text-center text-xs font-sans text-[#25251F]/60 tracking-wider">
          * Packaged under rigorous hygiene protocols to ensure pristine freshness in every shipment.
        </div>

      </div>
    </section>
  );
};
