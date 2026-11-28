import React from 'react';

export const BrandStory: React.FC = () => {
  return (
    <section id="story" className="py-24 sm:py-32 bg-[#123B2A] text-[#F7F1E5] relative overflow-hidden">
      {/* Decorative leaf watermarks */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#C7A45B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C7A45B] font-sans font-bold">
              Heritage & Heart
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F7F1E5] tracking-tight mb-4">
            A Journey Inspired by Tea
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#E9DCC5]/80">
            "The Healthy Life Style"
          </p>
        </div>

        {/* Narrative & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-6 text-sm sm:text-base text-[#E9DCC5]/85 font-light leading-relaxed">
            <p>
              <strong className="text-white font-medium">Odisha Tea Corporation</strong> was born out of a genuine love for authentic orthodox tea culture and a commitment to wholesome everyday living.
            </p>
            <p>
              In a commercial landscape dominated by fine dust, machine CTC grades, and artificial enhancers, we set out with a simple conviction: tea drinkers deserve the clean, uncompromised fragrance of pure whole leaves, exactly as harvested from the high-elevation gardens.
            </p>
            <p>
              Each leaf tells a story of morning dew, patient cultivation, and the skilled hands of tea pluckers. When you open a pack of Odisha Tea Corporation Darjeeling Tea, you are greeted not by generic processing, but by an authentic sensory connection to the soil, mist, and artisan traditions.
            </p>

            {/* Quote Block */}
            <blockquote className="my-4 pl-6 border-l-2 border-[#C7A45B] italic font-serif text-lg text-[#F7F1E5] py-2 bg-[#09291E]/40 rounded-r-xl">
              "We measure our success not merely in harvests, but in the moments of peace and vitality our tea brings to homes every single day."
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-xl bg-[#09291E]/60 border border-[#C7A45B]/20">
                <h4 className="font-serif text-lg font-bold text-[#C7A45B] mb-2">Our Mission</h4>
                <p className="text-xs sm:text-sm text-[#E9DCC5]/80 font-light leading-relaxed">
                  To deliver pure, estate-authentic whole-leaf teas that nurture health, soothe the senses, and honor the artisans who pluck each leaf.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#09291E]/60 border border-[#C7A45B]/20">
                <h4 className="font-serif text-lg font-bold text-[#C7A45B] mb-2">Our Vision</h4>
                <p className="text-xs sm:text-sm text-[#E9DCC5]/80 font-light leading-relaxed">
                  To establish Odisha Tea Corporation as a recognized symbol of natural living, unadulterated quality, and timeless tea hospitality.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column Visual Detail */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C7A45B]/30 relative group">
              <img
                src="public/images/tea-processing.jpg"
                alt="Orthodox tea withering on woven bamboo trays"
                className="w-full h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09291E] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5C77A] font-sans font-bold">
                  Artisanal Integrity
                </span>
                <p className="font-serif text-lg text-white font-medium">Handcrafted with traditional orthodox care</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
