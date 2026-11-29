import React, { useState } from 'react';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const Gallery: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Misty Dawn at High Terraces',
      category: 'Tea Gardens',
      image: 'images/tea-plantation.jpg',
    },
    {
      id: 'g2',
      title: 'Dew-Kissed Tender Shoots',
      category: 'Fresh Leaves',
      image: 'images/fresh-tea-leaves.jpg',
    },
    {
      id: 'g3',
      title: 'Orthodox Artisanal Crafting',
      category: 'Craftsmanship',
      image: 'images/tea-processing.jpg',
    },
    {
      id: 'g4',
      title: 'Golden Muscatel Infusion',
      category: 'The Perfect Cup',
      image: 'images/tea-cup.jpg',
    },
    {
      id: 'g5',
      title: 'Dawn Over Mountain Slopes',
      category: 'Estate Terroir',
      image: 'images/hero-preview.jpg',
    },
    {
      id: 'g6',
      title: 'Lush Hillside Plantations',
      category: 'Serene Nature',
      image: 'images/about-tea-plantation.jpg',
    },
  ];

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#F7F1E5] text-[#25251F] relative">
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

        {/* Symmetrical Balanced 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="relative h-[280px] sm:h-[320px] lg:h-[340px] rounded-2xl overflow-hidden cursor-pointer group shadow-lg border border-[#C7A45B]/25 bg-[#09291E] active:scale-98 transition-all duration-500 hover:shadow-2xl hover:border-[#C7A45B]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white" />
              
              {/* Floating zoom indicator */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>

              <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 text-white transition-all duration-300">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#123B2A]/80 border border-[#C7A45B]/40 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#E5C77A] font-sans font-bold mb-2">
                  {item.category}
                </span>
                <p className="font-serif text-lg sm:text-xl font-bold leading-tight">{item.title}</p>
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
