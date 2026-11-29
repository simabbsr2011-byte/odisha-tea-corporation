import React from 'react';

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  initials: string;
  rating: number;
  headline: string;
  review: string;
  tag: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 't1',
      name: 'Rajesh Mohapatra',
      location: 'Bhubaneswar, Odisha',
      role: 'Whole Leaf Connoisseur',
      initials: 'RM',
      rating: 5,
      headline: 'Distinctive muscatel aroma with zero bitterness',
      review:
        'Finding true whole-leaf orthodox Darjeeling tea with this depth of aroma in Odisha was a wonderful discovery. The liquor is clear amber and soothing, perfect for our family morning ritual.',
      tag: 'Verified Patron'
    },
    {
      id: 't2',
      name: 'Priyanka Sengupta',
      location: 'Kolkata, West Bengal',
      role: 'Culinary & Beverage Reviewer',
      initials: 'PS',
      rating: 5,
      headline: 'Exceptional leaf grading and airtight tin caddy',
      review:
        'The new vintage tin canister preserves the subtle floral fragrance brilliantly. Every brew unfurls unbroken tender leaves with authentic high-altitude notes. Truly The Healthy Life Style!',
      tag: 'Verified Buyer'
    },
    {
      id: 't3',
      name: 'Amitabh Verma',
      location: 'Cuttack, Odisha',
      role: 'Hospitality & Corporate Gifting Partner',
      initials: 'AV',
      rating: 5,
      headline: 'Highest quality feedback from our guests & executives',
      review:
        'We partnered with Odisha Tea Corporation for our corporate gift hampers and boutique guest suites. The presentation, purity, and luxurious taste received unanimous acclaim from our clients.',
      tag: 'Corporate Partner'
    }
  ];

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#E9DCC5]/25 text-[#25251F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
              Client Experiences
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] tracking-tight mb-4">
            Words from Our Tea Lovers
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#C7A45B]">
            Stories of warmth, wellbeing, and pure whole-leaf appreciation.
          </p>
        </div>

        {/* 3 Client Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-8 shadow-lg border border-[#C7A45B]/25 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:border-[#C7A45B] relative group"
            >
              <div className="absolute top-6 right-6 text-4xl font-serif text-[#C7A45B]/25 select-none group-hover:text-[#C7A45B]/40 transition-colors">
                “
              </div>

              <div>
                {/* 5 Golden Stars */}
                <div className="flex items-center gap-1 text-[#C7A45B] mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <h4 className="font-serif text-lg font-bold text-[#123B2A] mb-2 leading-snug">
                  "{t.headline}"
                </h4>

                <p className="font-sans text-sm text-[#25251F]/80 leading-relaxed font-light mb-6">
                  {t.review}
                </p>
              </div>

              <div className="pt-4 border-t border-[#C7A45B]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#123B2A] text-[#E5C77A] font-serif font-bold text-xs flex items-center justify-center border border-[#C7A45B]/40 shadow-sm">
                    {t.initials}
                  </div>
                  <div>
                    <span className="font-serif text-sm font-bold text-[#123B2A] block leading-tight">
                      {t.name}
                    </span>
                    <span className="font-sans text-[11px] text-[#25251F]/65 block mt-0.5">
                      {t.location}
                    </span>
                  </div>
                </div>

                <span className="text-[9px] uppercase tracking-wider px-2 py-1 rounded-full bg-[#FAF7F2] text-[#123B2A] font-sans font-semibold border border-[#C7A45B]/30">
                  {t.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
