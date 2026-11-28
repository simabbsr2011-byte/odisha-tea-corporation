import React, { useState } from 'react';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Misty Dawn at the High Terraces',
      category: 'Tea Gardens',
      image: 'public/images/tea-plantation.jpg',
      aspect: 'col-span-1 md:col-span-2 row-span-2 h-[380px]',
    },
    {
      id: 'g2',
      title: 'Dew-Kissed Tender Shoot',
      category: 'Fresh Leaves',
      image: 'public/images/fresh-tea-leaves.jpg',
      aspect: 'col-span-1 h-[240px]',
    },
    {
      id: 'g3',
      title: 'Orthodox Bamboo Withering',
      category: 'Craftsmanship',
      image: 'public/images/tea-processing.jpg',
      aspect: 'col-span-1 h-[240px]',
    },
    {
      id: 'g4',
      title: 'Golden Muscatel Infusion',
      category: 'Tea Cups',
      image: 'public/images/tea-cup.jpg',
      aspect: 'col-span-1 h-[280px]',
    },
    {
      id: 'g5',
      title: 'Odisha Tea Corporation Darjeeling Pack',
      category: 'Signature Product',
      image: 'public/images/darjeeling-tea.png',
      aspect: 'col-span-1 h-[280px]',
    },
    {
      id: 'g6',
      title: 'Sunrise Over Mountain Slopes',
      category: 'Landscape',
      image: 'public/images/hero-preview.jpg',
      aspect: 'col-span-1 md:col-span-2 h-[280px]',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F7F1E5] text-[#25251F] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
              Visual Moments
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] tracking-tight mb-4">
            Moments Made Better with Tea
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#25251F]/70 font-light">
            Glimpses of pristine hill estates, artisan withering, and tranquil teacups.
          </p>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group shadow-md border border-[#C7A45B]/20 bg-white ${item.aspect}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white" />
              <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5C77A] font-sans font-bold">
                  {item.category}
                </span>
                <p className="font-serif text-lg font-medium">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#09291E] rounded-2xl overflow-hidden border border-[#C7A45B]/40 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#C7A45B] hover:text-[#09291E] transition-colors"
            >
              ✕
            </button>
            <div className="max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-6 bg-[#09291E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C7A45B]/20">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#C7A45B] font-sans font-semibold">
                  {activePhoto.category}
                </span>
                <h4 className="font-serif text-xl font-bold mt-0.5">{activePhoto.title}</h4>
              </div>
              <button
                onClick={() => setActivePhoto(null)}
                className="text-xs font-sans uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-[#C7A45B]/40 text-[#E9DCC5] hover:bg-[#C7A45B] hover:text-[#09291E] transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
