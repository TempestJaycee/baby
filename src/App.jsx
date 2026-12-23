import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { siteConfig } from './config';
import { resolveAssetPath } from './utils/asset';
import { createMusicController } from './utils/audio';
import ScrollProgress from './components/ScrollProgress';
import AmbientEffects from './components/AmbientEffects';
import CursorHeartTrail from './components/CursorHeartTrail';
import MusicButton from './components/MusicButton';
import TeddyCompanion from './components/TeddyCompanion';
import EasterEggModal from './components/EasterEggModal';
import IntroOverlay from './components/IntroOverlay';
import HeroSection from './components/HeroSection';
import StoryTimeline from './components/StoryTimeline';
import MemoryGallery from './components/MemoryGallery';
import ReasonsGrid from './components/ReasonsGrid';
import LoveLetter from './components/LoveLetter';
import LoveCoupons from './components/LoveCoupons';
import BirthdayCake from './components/BirthdayCake';
import FinalSurprise from './components/FinalSurprise';

const LoveMap = lazy(() => import('./components/LoveMap'));

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [musicState, setMusicState] = useState({
    isPlaying: false,
    usingFallback: false,
  });
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const musicCtrlRef = useRef(null);

  useEffect(() => {
    document.title = `Happy Birthday, ${siteConfig.herName} ♡`;

    const controller = createMusicController({
      src: resolveAssetPath(siteConfig.music.src),
      volume: siteConfig.music.volume,
      onStateChange: setMusicState,
    });
    musicCtrlRef.current = controller;

    return () => {
      controller.destroy();
    };
  }, []);

  const handleStartMusic = () => {
    musicCtrlRef.current?.play();
  };

  const handleToggleMusic = () => {
    musicCtrlRef.current?.toggle();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh relative text-berry selection:bg-rose-soft/40 selection:text-berry">
        {/* Global decorations & interactive overlays */}
        <ScrollProgress />
        <AmbientEffects />
        <CursorHeartTrail />

        <AnimatePresence>
          {!introDone && (
            <IntroOverlay
              onStartMusic={handleStartMusic}
              onOpenComplete={() => setIntroDone(true)}
            />
          )}
        </AnimatePresence>

        {/* Main Birthday Website */}
        <main className="relative z-10">
          <HeroSection onUnlockEasterEgg={() => setEasterEggOpen(true)} />
          <StoryTimeline />
          <MemoryGallery />
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-berry-muted">
                Loading our special map...
              </div>
            }
          >
            <LoveMap />
          </Suspense>
          <ReasonsGrid />
          <LoveLetter />
          <LoveCoupons />
          <BirthdayCake />
          <FinalSurprise />
        </main>

        {introDone && (
          <>
            <TeddyCompanion />
            <MusicButton
              isPlaying={musicState.isPlaying}
              usingFallback={musicState.usingFallback}
              onToggle={handleToggleMusic}
            />
          </>
        )}

        <EasterEggModal
          open={easterEggOpen}
          onClose={() => setEasterEggOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
