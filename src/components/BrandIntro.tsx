import React from 'react';

export const BrandIntro: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F7F1E5] text-[#25251F] relative overflow-hidden">
      {/* Subtle background ornamentation */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C7A45B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column — Editorial Photography Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-[#C7A45B]/30 group">
              <img
                src="images/tea-plantation.jpg"
                alt="High altitude tea garden landscape"
                className="w-full h-[320px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white pr-4">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5C77A] font-sans font-semibold">
                  Estate Landscape
                </span>
                <p className="font-serif text-lg font-medium">Terraced garden slopes & pristine hill estates</p>
              </div>
            </div>

            {/* Overlapping secondary photo */}
            <div className="hidden sm:block absolute -bottom-10 -right-6 w-56 h-64 rounded-xl overflow-hidden shadow-2xl border-4 border-[#F7F1E5] z-20 group">
              <img
                src="images/fresh-tea-leaves.jpg"
                alt="Two leaves and a bud with morning dew"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>

            {/* Subtle decorative quote seal */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#123B2A] text-[#C7A45B] border border-[#C7A45B]/40 flex flex-col items-center justify-center text-center p-2 shadow-lg hidden md:flex">
              <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-[#F7F1E5]">100%</span>
              <span className="text-[8px] uppercase tracking-wider font-serif">Orthodox</span>
            </div>
          </div>

          {/* Right Column — Editorial Brand Philosophy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-[#C7A45B]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
                Brand Philosophy
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] leading-tight mb-6">
              More Than Just Tea.
              <br />
              <span className="italic font-normal text-[#C7A45B]">It's an Experience.</span>
            </h2>

            {/* Narrative */}
            <p className="font-sans text-base text-[#25251F]/85 leading-relaxed mb-6 font-light">
              At <strong className="font-semibold text-[#123B2A]">Odisha Tea Corporation</strong>, we believe that true tea is not merely a refreshment—it is an art form, a serene morning contemplation, and a testament to nature's quiet generosity.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#25251F]/80 leading-relaxed mb-8 font-light">
              Guided by our motto, <em className="text-[#123B2A] font-serif font-semibold">"The Healthy Life Style"</em>, we present authentic, unadulterated whole-leaf tea that preserves the intrinsic volatile oils, natural antioxidants, and fragrant muscatel notes gifted by sun, rain, and mist.
            </p>

            {/* Visual Pillars */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-8 pt-4 border-t border-[#C7A45B]/30">
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#123B2A]">Orthodox</span>
                <span className="text-xs font-sans text-[#25251F]/70 tracking-wide mt-1">Whole leaf craftsmanship without dust</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#C7A45B]">Natural</span>
                <span className="text-xs font-sans text-[#25251F]/70 tracking-wide mt-1">Preserving natural antioxidants & aroma</span>
              </div>
            </div>

            {/* CTA Link */}
            <div>
              <a
                href="#story"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-sans font-bold text-[#123B2A] hover:text-[#C7A45B] transition-colors group"
              >
                <span>Discover Our Story</span>
                <span className="w-8 h-[1px] bg-[#123B2A] group-hover:bg-[#C7A45B] group-hover:w-12 transition-all duration-300" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
