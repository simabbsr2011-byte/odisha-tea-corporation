import React from 'react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      title: 'Quality Focus',
      kicker: 'Whole Leaf Purity',
      description: 'We prioritize orthodox whole-leaf grade harvests, rejecting industrial tea sweepings, chemical additives, and artificial flavoring agents.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      )
    },
    {
      title: 'Rich Tea Experience',
      kicker: 'Sensory Balance',
      description: 'Complex muscatel bouquets, gentle floral aromas, and smooth mouthfeel designed to elevate daily morning and afternoon teatime into meditative moments.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      )
    },
    {
      title: 'Natural Inspiration',
      kicker: 'The Healthy Life Style',
      description: 'Built on the belief that everyday wellbeing begins with clean hydration. Rich in naturally occurring polyphenols, catechins, and clean vigor.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    },
    {
      title: 'Passion for Tea',
      kicker: 'Artisanal Care',
      description: 'Driven by deep respect for the growers, pluckers, and centuries-old orthodox tea rituals that protect regional heritage for future generations.',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 8c-2.8 0-5 2.2-5 5 0 3.3 5 8 5 8s5-4.7 5-8c0-2.8-2.2-5-5-5z" />
          <path d="M12 3v3" />
          <path d="M6.3 7.3l2.1 2.1" />
          <path d="M17.7 7.3l-2.1 2.1" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F7F1E5] text-[#25251F] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
              Commitment to Excellence
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] tracking-tight mb-4">
            Experience the Difference
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#25251F]/70 font-light">
            Why connoisseurs and everyday tea drinkers trust Odisha Tea Corporation.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-2xl border border-[#C7A45B]/20 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#F7F1E5] text-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center mb-6 group-hover:bg-[#123B2A] group-hover:text-[#E5C77A] group-hover:border-[#123B2A] transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#C7A45B] font-sans font-semibold mb-1">
                  {item.kicker}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#123B2A] mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#25251F]/75 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7F1E5] flex items-center justify-between text-[11px] font-sans font-semibold text-[#123B2A] uppercase tracking-wider">
                <span>Verified Standard</span>
                <span className="text-[#C7A45B]">✓</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
