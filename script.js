(() => {
  const TOTAL_FRAMES = 215;
  const canvas = document.getElementById('frameCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const loader = document.getElementById('loader');
  const progressText = document.getElementById('progress-text');
  const progressBar = document.getElementById('progress-bar');

  const images = new Array(TOTAL_FRAMES);
  let loadedCount = 0;
  let hasInitializedPosition = false;

  // LERP interpolation variables
  let currentFrame = 0;
  let targetFrame = 0;
  let lastDrawnFrame = -1;

  function getFramePath(index) {
    const num = String(index).padStart(3, '0');
    return `frames/frame_${num}.jpg`;
  }

  // Handle canvas sizing and high-DPI crisp rendering
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Redraw current frame immediately on resize
    drawFrame(Math.round(currentFrame), true);
  }

  // Find nearest loaded frame as fallback to prevent any blank frames/flicker
  function getNearestLoadedImage(index) {
    if (images[index] && images[index].complete && images[index].naturalWidth > 0) {
      return images[index];
    }
    // Search outwards for nearest available frame
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = index - offset;
      if (prev >= 0 && images[prev] && images[prev].complete && images[prev].naturalWidth > 0) {
        return images[prev];
      }
      const next = index + offset;
      if (next < TOTAL_FRAMES && images[next] && images[next].complete && images[next].naturalWidth > 0) {
        return images[next];
      }
    }
    return null;
  }

  // Draw frame with object-fit: cover scaling
  function drawFrame(frameIndex, forceRedraw = false) {
    if (!forceRedraw && frameIndex === lastDrawnFrame) return;

    const img = getNearestLoadedImage(frameIndex);
    if (!img) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const hRatio = canvasWidth / img.naturalWidth;
    const vRatio = canvasHeight / img.naturalHeight;
    const ratio = Math.max(hRatio, vRatio);

    const drawWidth = Math.round(img.naturalWidth * ratio);
    const drawHeight = Math.round(img.naturalHeight * ratio);
    const drawX = Math.round((canvasWidth - drawWidth) / 2);
    const drawY = Math.round((canvasHeight - drawHeight) / 2);

    ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, drawX, drawY, drawWidth, drawHeight);
    lastDrawnFrame = frameIndex;
  }

  // Calculate target frame from scroll progress
  function updateScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    targetFrame = scrollFraction * (TOTAL_FRAMES - 1);

    if (!hasInitializedPosition) {
      currentFrame = targetFrame;
      hasInitializedPosition = true;
    }
  }

  // Continuous animation frame loop with smooth linear interpolation
  function renderLoop() {
    // 0.08 damping provides fluid Apple-like scroll inertia
    currentFrame += (targetFrame - currentFrame) * 0.08;

    const frameToDraw = Math.round(currentFrame);
    drawFrame(frameToDraw);

    requestAnimationFrame(renderLoop);
  }

  // Preload frames in memory
  function preloadImages() {
    updateScroll();

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const frameNum = i + 1;
      const img = new Image();

      // Attach handlers before setting src to avoid missed cache events
      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
        progressText.textContent = `${percent}%`;
        progressBar.style.width = `${percent}%`;

        // Draw initial frame as soon as frame 1 arrives
        if (i === 0 && lastDrawnFrame === -1) {
          drawFrame(0, true);
        }

        if (loadedCount >= TOTAL_FRAMES) {
          onAllImagesLoaded();
        }
      };

      img.onerror = () => {
        console.warn(`Could not load ${getFramePath(frameNum)}`);
        loadedCount++;
        if (loadedCount >= TOTAL_FRAMES) {
          onAllImagesLoaded();
        }
      };

      img.src = getFramePath(frameNum);
      images[i] = img;
    }
  }

  function onAllImagesLoaded() {
    loader.classList.add('loaded');
    updateScroll();
    drawFrame(Math.round(currentFrame), true);
  }

  // Bind events
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', updateScroll, { passive: true });

  // Init
  resizeCanvas();
  preloadImages();
  requestAnimationFrame(renderLoop);
})();
