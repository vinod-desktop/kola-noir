'use client';

import { useEffect, useState } from 'react';

interface FrameManifest {
  total: number;
}

interface LoadingScreenProps {
  onComplete: (images: HTMLImageElement[]) => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [percent, setPercent] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      // frame count is generated at extraction time (see public/frames/manifest.json)
      // so it always matches however many frames actually got extracted
      const res = await fetch('/frames/manifest.json');
      const manifest: FrameManifest = await res.json();
      const totalFrames = manifest.total;

      let loaded = 0;
      const images: HTMLImageElement[] = new Array(totalFrames);

      const finish = () => {
        if (cancelled) return;
        setPercent(100);
        setFadeOut(true);
        setTimeout(() => {
          if (cancelled) return;
          setHidden(true);
          onComplete(images);
        }, 800);
      };

      for (let i = 0; i < totalFrames; i++) {
        const img = new Image();
        const frameNumber = String(i + 1).padStart(4, '0');
        img.src = `/frames/frame_${frameNumber}.webp`;
        images[i] = img;

        const onSettle = () => {
          loaded += 1;
          setPercent(Math.floor((loaded / totalFrames) * 100));
          if (loaded === totalFrames) finish();
        };

        // decode() forces the full bitmap to be ready now, not lazily on
        // first canvas draw — without this, scrubbing to a frame that's
        // never been painted yet causes a visible decode hitch mid-scroll
        img.decode().then(onSettle, onSettle);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
      style={{
        background: 'var(--bg-deep)',
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.8s ease',
        pointerEvents: fadeOut ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: '14px',
          letterSpacing: '7px',
          color: 'var(--caramel)',
          fontWeight: 500,
        }}
      >
        KOLA NOIR
      </div>
      <div
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: '10px',
          letterSpacing: '4px',
          color: 'var(--cream-muted)',
          marginTop: '14px',
        }}
      >
        POURING...
      </div>
      <div
        style={{
          width: '200px',
          height: '1px',
          background: 'rgba(255,255,255,0.08)',
          marginTop: '32px',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--caramel), var(--caramel-light))',
            transition: 'width 0.2s ease',
          }}
        />
      </div>
      <div
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: '11px',
          color: 'var(--cream-muted)',
          marginTop: '16px',
        }}
      >
        {percent}%
      </div>
    </div>
  );
}
