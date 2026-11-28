import React from 'react';

export const GardenToCup: React.FC = () => {
  const stages = [
    {
      num: '01',
      title: 'The Tea Garden',
      subtitle: 'Single-Origin Terroir',
      description: 'Lush mountain slopes nourished by pristine Himalayan mist, pure spring water, and high diurnal temperature swings that concentrate aromatic polyphenols.',
      image: 'public/images/tea-plantation.jpg',
    },
    {
      num: '02',
      title: 'Fresh Tea Leaves',
      subtitle: 'Two Leaves & a Bud',
      description: 'Carefully hand-plucked at early dawn when tender buds retain morning dew, protecting fragile botanical oils from heat and oxidation.',
      image: 'public/images/fresh-tea-leaves.jpg',
    },
    {
      num: '03',
      title: 'The Art of Processing',
      subtitle: 'Orthodox Craftsmanship',
      description: 'Traditional slow withering on bamboo trays followed by gentle hand-rolling to rupture leaf cells without crushing whole orthodox structures.',
      image: 'public/images/tea-processing.jpg',
    },
    {
      num: '04',
      title: 'The Perfect Cup',
      subtitle: 'Amber Infusion',
      description: 'Steeped in hot spring water to release radiant golden liquor, floral top notes, and the unmistakable natural briskness of authentic whole-leaf tea.',
      image: 'public/images/tea-cup.jpg',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#123B2A] text-[#F7F1E5] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-radial-gradient from-[#1A4D38]/50 via-transparent to-black/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C7A45B] font-sans font-bold">
              The Journey
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F7F1E5] tracking-tight mb-4">
            From Nature to Your Cup
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#E9DCC5]/80 font-light max-w-lg mx-auto">
            Honoring traditional tea wisdom across every step of transformation from mist-covered slopes to your cup.
          </p>
        </div>

        {/* 4 Stages Layout */}
        <div className="relative">
          {/* Connecting Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-[110px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[#C7A45B]/60 to-transparent z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {stages.map((stage) => (
              <div key={stage.num} className="flex flex-col items-center text-center group">
                
                {/* Numbered Ring Marker */}
                <div className="w-14 h-14 rounded-full bg-[#09291E] border-2 border-[#C7A45B] flex items-center justify-center font-serif text-lg font-bold text-[#E5C77A] shadow-xl shadow-black/40 mb-6 group-hover:scale-110 group-hover:border-[#E5C77A] transition-all duration-300">
                  {stage.num}
                </div>

                {/* Stage Image */}
                <div className="w-full h-44 rounded-xl overflow-hidden mb-6 border border-[#C7A45B]/30 shadow-lg relative">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Content */}
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#C7A45B] font-sans font-semibold mb-1">
                  {stage.subtitle}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#F7F1E5] mb-3">
                  {stage.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#E9DCC5]/80 font-light leading-relaxed">
                  {stage.description}
                </p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
