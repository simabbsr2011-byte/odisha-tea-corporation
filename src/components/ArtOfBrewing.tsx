import React, { useState, useEffect } from 'react';

export const ArtOfBrewing: React.FC = () => {
  // Interactive Steeping Timer
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState(3);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerRunning && timerSeconds !== null && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timerSeconds]);

  const startTimer = (mins: number) => {
    setSelectedMinutes(mins);
    setTimerSeconds(mins * 60);
    setTimerRunning(true);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const steps = [
    {
      num: '01',
      title: 'Water Temperature',
      detail: 'Bring fresh, filtered spring water to a gentle boil (90°C – 95°C). Avoid prolonged boiling to maintain dissolved oxygen levels essential for floral notes.',
    },
    {
      num: '02',
      title: 'Leaf Measurement',
      detail: 'Use approximately 2 to 2.5 grams (one level teaspoon) of whole orthodox leaf for every 200ml cup of water.',
    },
    {
      num: '03',
      title: 'Infusion Duration',
      detail: 'Pour hot water over the leaves and steep undisturbed for 3 to 4 minutes. Allow the rolled orthodox leaves to slowly unfurl.',
    },
    {
      num: '04',
      title: 'The Ritual of Serving',
      detail: 'Strain into a warm transparent glass teacup. Savor first the aromatic steam before enjoying the amber liquor pure, or with a drop of raw wildflower honey.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#E9DCC5] text-[#25251F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#123B2A]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#123B2A] font-sans font-bold">
              Brewing Ritual
            </span>
            <span className="w-8 h-[1px] bg-[#123B2A]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#123B2A] tracking-tight mb-4">
            Make Every Cup Special
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#25251F]/80 font-light">
            A meditative guide to drawing out the delicate muscatel nuances of whole orthodox leaves.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column — Teacup Photography */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C7A45B]/40 group relative">
              <img
                src="public/images/tea-cup.jpg"
                alt="Steaming transparent glass teacup with amber tea on wooden table"
                className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5C77A] font-sans font-bold">
                  Amber Liquor
                </span>
                <p className="font-serif text-lg font-medium">Clear, fragrant, and vibrant liquor</p>
              </div>
            </div>

            {/* Steeping Timer Interactive Widget */}
            <div className="mt-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-[#C7A45B]/30 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#123B2A]">
                  Interactive Steeping Timer
                </span>
                {timerSeconds !== null && (
                  <span className="font-serif text-xl font-bold text-[#7A2222]">
                    {formatTime(timerSeconds)}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[3, 4, 5].map((m) => (
                  <button
                    key={m}
                    onClick={() => startTimer(m)}
                    className={`py-2 px-3 rounded-lg text-xs font-sans font-bold transition-all ${
                      selectedMinutes === m && timerRunning
                        ? 'bg-[#123B2A] text-[#F7F1E5] ring-2 ring-[#C7A45B]'
                        : 'bg-[#F7F1E5] text-[#123B2A] hover:bg-[#C7A45B]/20'
                    }`}
                  >
                    {m} Min {m === 3 ? '(Light)' : m === 4 ? '(Classic)' : '(Bold)'}
                  </button>
                ))}
              </div>

              {timerSeconds === 0 && (
                <div className="mt-3 text-center text-xs font-serif font-bold text-[#123B2A] animate-pulse">
                  ✨ Perfect Infusion Reached! Strain and Enjoy.
                </div>
              )}
            </div>
          </div>

          {/* Right Column — Step by Step Preparation Guide */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white/80 backdrop-blur-sm p-6 sm:p-7 rounded-xl border border-[#C7A45B]/20 shadow-sm hover:shadow-md transition-all flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-full bg-[#123B2A] text-[#E5C77A] flex-shrink-0 flex items-center justify-center font-serif text-lg font-bold shadow-md">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#123B2A] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#25251F]/80 font-light leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
