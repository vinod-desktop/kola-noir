'use client';

import { useEffect, useState, useRef } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const rafId = useRef<number>();

  useEffect(() => {
    const update = () => {
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      const raw = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setProgress(Math.min(1, Math.max(0, raw)));
      rafId.current = requestAnimationFrame(update);
    };
    rafId.current = requestAnimationFrame(update);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return progress;
}
