import React, { useEffect, useRef, useState } from 'react';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textStage1Ref = useRef<HTMLDivElement>(null);
  const textStage3Ref = useRef<HTMLDivElement>(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  const TOTAL_FRAMES = 215;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  // Preload all 215 frames
  useEffect(() => {
    let loaded = 0;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    const getPath = (idx: number) => {
      const num = String(idx).padStart(3, '0');
      return `frames/frame_${num}.jpg`;
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = () => {
        loaded++;
        const pct = Math.floor((loaded / TOTAL_FRAMES) * 100);
        setLoadingProgress(pct);

        if (i === 0 && lastDrawnFrameRef.current === -1) {
          drawFrame(0);
        }

        if (loaded >= TOTAL_FRAMES) {
          setIsPreloaded(true);
        }
      };
      img.onerror = () => {
        loaded++;
        if (loaded >= TOTAL_FRAMES) setIsPreloaded(true);
      };
      img.src = getPath(i + 1);
      imgs[i] = img;
    }
    imagesRef.current = imgs;
  }, []);

  // Draw frame with object-fit: cover logic
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Find nearest loaded frame
      for (let off = 1; off < TOTAL_FRAMES; off++) {
        const p = frameIndex - off;
        if (p >= 0 && imagesRef.current[p]?.complete && imagesRef.current[p].naturalWidth > 0) {
          img = imagesRef.current[p];
          break;
        }
        const n = frameIndex + off;
        if (n < TOTAL_FRAMES && imagesRef.current[n]?.complete && imagesRef.current[n].naturalWidth > 0) {
          img = imagesRef.current[n];
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = canvas.width;
    const h = canvas.height;
    const hRatio = w / img.naturalWidth;
    const vRatio = h / img.naturalHeight;
    const ratio = Math.max(hRatio, vRatio);

    const drawW = Math.round(img.naturalWidth * ratio);
    const drawH = Math.round(img.naturalHeight * ratio);
    const drawX = Math.round((w - drawW) / 2);
    const drawY = Math.round((h - drawH) / 2);

    ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, drawX, drawY, drawW, drawH);
    lastDrawnFrameRef.current = frameIndex;
  };

  // Canvas resize listener
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasRef.current.width = Math.round(window.innerWidth * dpr);
      canvasRef.current.height = Math.round(window.innerHeight * dpr);
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }
      drawFrame(Math.round(currentFrameRef.current));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll listener for frame calculation & text choreography
  useEffect(() => {
    let animId: number;

    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = container.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      // Calculate progress from 0 to 1 inside the pinned hero track
      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      targetFrameRef.current = progress * (TOTAL_FRAMES - 1);

      // Stage 1 & 2 Text choreography
      if (textStage1Ref.current) {
        if (progress < 0.28) {
          const fadeOut = Math.max(0, 1 - progress / 0.22);
          const moveUp = progress * 140;
          textStage1Ref.current.style.opacity = String(fadeOut);
          textStage1Ref.current.style.transform = `translateY(-${moveUp}px)`;
          textStage1Ref.current.style.pointerEvents = progress > 0.15 ? 'none' : 'auto';
        } else {
          textStage1Ref.current.style.opacity = '0';
          textStage1Ref.current.style.pointerEvents = 'none';
        }
      }

      // Stage 3 & 4 Feature Pills
      if (textStage3Ref.current) {
        if (progress >= 0.35 && progress <= 0.85) {
          const fadeInOut = progress < 0.5
            ? (progress - 0.35) / 0.15
            : progress > 0.72
            ? (0.85 - progress) / 0.13
            : 1;
          textStage3Ref.current.style.opacity = String(Math.max(0, Math.min(1, fadeInOut)));
          textStage3Ref.current.style.transform = `translateY(${(0.6 - progress) * 40}px)`;
        } else {
          textStage3Ref.current.style.opacity = '0';
        }
      }
    };

    // Smooth LERP render loop
    const renderLoop = () => {
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.09;
      const frameIndex = Math.round(currentFrameRef.current);

      if (frameIndex !== lastDrawnFrameRef.current) {
        drawFrame(frameIndex);
      }
      animId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    animId = requestAnimationFrame(renderLoop);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div ref={containerRef} id="hero" className="relative h-[280vh] sm:h-[340vh] lg:h-[380vh] w-full bg-[#09291E]">
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Canvas for 60fps frame scrubbing */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        />

        {/* Ambient Film Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09291E] via-transparent to-black/40 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/50 pointer-events-none z-10" />

        {/* Stage 1 Editorial Headlines */}
        <div
          ref={textStage1Ref}
          className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-12 flex flex-col justify-center items-start transition-opacity duration-300 will-change-transform"
        >
          <div className="max-w-2xl pt-20 sm:pt-0">
            {/* Editorial Kicker */}
            <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-1.5 rounded-full bg-[#123B2A]/70 border border-[#C7A45B]/40 backdrop-blur-md mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C7A45B] animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#E9DCC5]">
                Estate Orthodox Tea
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F7F1E5] tracking-tight leading-[1.1] mb-4 sm:mb-6 drop-shadow-md">
              A Taste of Nature.
              <br />
              <span className="text-[#C7A45B] italic font-normal">A Legacy of Tea.</span>
            </h1>

            {/* Supporting Text */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#E9DCC5]/90 font-light leading-relaxed mb-6 sm:mb-8 max-w-xl drop-shadow">
              Discover the richness of tea, crafted to bring nature closer to every cup. Handcrafted single-origin orthodox leaves celebrating health, serenity, and timeless craftsmanship.
            </p>

            {/* CTAs (Mobile Stacked & Touch-Friendly) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#collection"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-full bg-[#C7A45B] hover:bg-[#E5C77A] active:scale-95 text-[#09291E] font-sans text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-xl shadow-black/40"
              >
                Explore Our Tea
              </a>
              <a
                href="#story"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-full bg-black/40 hover:bg-[#123B2A]/80 active:scale-95 border border-[#F7F1E5]/40 text-[#F7F1E5] font-sans text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-300 hover:border-[#C7A45B]"
              >
                Discover Our Story
              </a>
            </div>
          </div>

          {/* Scroll Prompt */}
          <div className="absolute bottom-8 left-6 sm:left-12 flex items-center gap-3 text-xs tracking-[0.25em] text-[#E9DCC5]/70 uppercase font-sans">
            <span className="w-5 h-8 rounded-full border border-[#C7A45B]/50 flex items-start justify-center p-1">
              <span className="w-1 h-2 rounded-full bg-[#C7A45B] animate-bounce" />
            </span>
            <span>Scroll to Immerse</span>
          </div>
        </div>

        {/* Stage 3 & 4 Overlay Floating Badges */}
        <div
          ref={textStage3Ref}
          className="absolute z-20 inset-0 pointer-events-none flex flex-col justify-end pb-24 items-center opacity-0 transition-opacity duration-300"
        >
          <div className="flex flex-wrap items-center justify-center gap-4 max-w-3xl px-6">
            <div className="px-5 py-2.5 rounded-full bg-[#09291E]/80 border border-[#C7A45B]/50 backdrop-blur-md text-center">
              <span className="text-xs font-serif tracking-[0.2em] text-[#F7F1E5] font-semibold uppercase">
                100% Whole Orthodox Leaf
              </span>
            </div>
            <div className="px-5 py-2.5 rounded-full bg-[#09291E]/80 border border-[#C7A45B]/50 backdrop-blur-md text-center">
              <span className="text-xs font-serif tracking-[0.2em] text-[#C7A45B] font-semibold uppercase">
                High Elevation Misty Estates
              </span>
            </div>
            <div className="px-5 py-2.5 rounded-full bg-[#09291E]/80 border border-[#C7A45B]/50 backdrop-blur-md text-center">
              <span className="text-xs font-serif tracking-[0.2em] text-[#F7F1E5] font-semibold uppercase">
                Natural Muscatel Aroma
              </span>
            </div>
          </div>
        </div>

        {/* Frame Preloader Indicator */}
        {!isPreloaded && (
          <div className="absolute bottom-6 right-6 z-30 flex items-center gap-3 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-[#C7A45B]/30 text-[11px] font-sans tracking-widest text-[#E9DCC5]">
            <div className="w-3 h-3 rounded-full border-2 border-[#C7A45B] border-t-transparent animate-spin" />
            <span>Caching Frames {loadingProgress}%</span>
          </div>
        )}
      </div>
    </div>
  );
};
