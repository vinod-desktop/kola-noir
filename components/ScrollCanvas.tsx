'use client';

import { useEffect, useRef } from 'react';

interface ScrollCanvasProps {
  images: HTMLImageElement[];
  onProgress?: (progress: number) => void;
  children?: React.ReactNode;
}

const EASE = 0.08;
const SNAP_THRESHOLD = 0.1;

export default function ScrollCanvas({ images, onProgress, children }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastDrawnFrameRef = useRef(-1);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const isMobile = () => window.innerWidth < 768;
    // only the first half of the extracted frames (calm -> full eruption) is
    // ever scrolled to; the reseal back to calm is achieved by reverse-playing
    // this same range on the way back up, not by scrolling into the second
    // half of the clip
    const maxFrame = Math.floor(images.length / 2);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bgDeep = getComputedStyle(document.documentElement).getPropertyValue('--bg-deep').trim() || '#0A0503';

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      lastDrawnFrameRef.current = -1;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (index: number) => {
      const img = images[index];
      if (!img || !img.complete) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // fallback only — cover mode always fills the full canvas with the
      // frame itself, so this is never actually visible
      ctx.fillStyle = bgDeep;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // cover fit: scale up to fill the viewport completely, cropping overflow
      const scale = Math.max(canvasWidth / img.width, canvasHeight / img.height);
      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;

      // horizontal: centered. vertical: top-anchored so any cropped overflow
      // (only ever happens on wide viewports) is taken from the bottom —
      // dark empty space and the bottle base — never from the cap/headroom
      const offsetX = (canvasWidth - drawWidth) / 2;
      const offsetY = 0;

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // scroll only ever updates the target; the persistent render loop below
    // eases the drawn frame toward it. A single pending flag throttles a
    // burst of scroll events down to one target update per animation frame.
    const updateTarget = () => {
      scrollTicking = false;

      const rect = container.getBoundingClientRect();
      const scrollableHeight = container.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = scrollableHeight > 0
        ? Math.min(1, Math.max(0, scrolled / scrollableHeight))
        : 0;

      onProgress?.(progress);
      targetFrameRef.current = progress * maxFrame;
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(updateTarget);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTarget);
    updateTarget();

    // one rAF loop for the entire page lifetime — never started or stopped
    // on scroll, which is what caused the cold-start judder
    let rafId: number;
    const render = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) < SNAP_THRESHOLD) {
        currentFrameRef.current = targetFrameRef.current;
      } else {
        currentFrameRef.current += diff * EASE;
      }

      let roundedFrame = Math.round(currentFrameRef.current);

      if (isMobile()) {
        roundedFrame = Math.round(roundedFrame / 2) * 2;
      }

      roundedFrame = Math.min(maxFrame, Math.max(0, roundedFrame));

      if (roundedFrame !== lastDrawnFrameRef.current) {
        draw(roundedFrame);
        lastDrawnFrameRef.current = roundedFrame;
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [images, onProgress]);

  return (
    <div ref={containerRef} style={{ height: '800vh', position: 'relative' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          background: 'var(--bg-deep)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(rgba(197,123,44,0.06) 0%, rgba(197,123,44,0) 70%)',
            zIndex: 1,
          }}
        />
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 2 }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 3 }}>{children}</div>
      </div>
    </div>
  );
}
