'use client';

import { useCallback, useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import ScrollCanvas from '@/components/ScrollCanvas';
import TextOverlay from '@/components/TextOverlay';
import OriginSection from '@/components/OriginSection';
import ProcessQuote from '@/components/ProcessQuote';
import TastingNotes from '@/components/TastingNotes';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [heroProgress, setHeroProgress] = useState(0);
  const pageProgress = useScrollProgress();

  const handleComplete = useCallback((imgs: HTMLImageElement[]) => {
    setImages(imgs);
    setLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen onComplete={handleComplete} />
      {loaded && (
        <>
          <div
            className="scroll-progress-bar"
            style={{ width: `${pageProgress * 100}%` }}
          />
          <Navbar />
          <ScrollCanvas images={images} onProgress={setHeroProgress}>
            <TextOverlay progress={heroProgress} />
          </ScrollCanvas>
          <OriginSection />
          <ProcessQuote />
          <TastingNotes />
          <FinalCTA />
          <Footer />
        </>
      )}
    </>
  );
}
