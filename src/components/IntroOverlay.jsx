import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../config';
import { BlossomSvg, HeartSvg, PetalSvg } from './SvgArtwork';

const BURST_PETALS = [
  { id: 'bp1', left: '14%', delay: 0.05, color: '#FFCADB' },
  { id: 'bp2', left: '28%', delay: 0.15, color: '#F99BB8' },
  { id: 'bp3', left: '46%', delay: 0.08, color: '#FFD6E4' },
  { id: 'bp4', left: '64%', delay: 0.18, color: '#F47296' },
  { id: 'bp5', left: '82%', delay: 0.1, color: '#FFCADB' },
  { id: 'bp6', left: '90%', delay: 0.22, color: '#F99BB8' },
];

const BURST_HEARTS = [
  { id: 'bh1', left: '20%', delay: 0.05, size: 'w-5 h-5' },
  { id: 'bh2', left: '38%', delay: 0.15, size: 'w-6 h-6' },
  { id: 'bh3', left: '52%', delay: 0.02, size: 'w-7 h-7' },
  { id: 'bh4', left: '68%', delay: 0.12, size: 'w-5 h-5' },
  { id: 'bh5', left: '80%', delay: 0.2, size: 'w-6 h-6' },
];

/**
 * Section 1: Closed blush envelope / gift cover.
 * Tapping blooms flowers from the edges, drops petals, floats hearts,
 * starts background music inside the user gesture, and fades into the site.
 */
export default function IntroOverlay({ onOpenComplete, onStartMusic }) {
  const shouldReduceMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    onStartMusic?.();
    setOpening(true);

    const finishDelay = shouldReduceMotion ? 320 : 1550;
    setTimeout(() => {
      onOpenComplete?.();
    }, finishDelay);
  };

  return (
    <motion.div
      key="intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-5 overflow-hidden bg-gradient-to-br from-cream via-blush to-blush-deep/80"
    >
      {/* Edge-blooming flowers */}
      <AnimatePresence>
        {opening && !shouldReduceMotion && (
          <>
            {[
              { pos: '-top-6 -left-6', rot: -15, delay: 0 },
              { pos: '-top-6 -right-6', rot: 20, delay: 0.08 },
              { pos: '-bottom-6 -left-6', rot: 15, delay: 0.12 },
              { pos: '-bottom-6 -right-6', rot: -20, delay: 0.06 },
              { pos: 'top-1/2 -left-8 -translate-y-1/2', rot: 10, delay: 0.14 },
              { pos: 'top-1/2 -right-8 -translate-y-1/2', rot: -10, delay: 0.16 },
            ].map((flower, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0, opacity: 0, rotate: flower.rot - 40 }}
                animate={{ scale: 1.55, opacity: 1, rotate: flower.rot }}
                transition={{
                  duration: 0.9,
                  delay: flower.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`absolute pointer-events-none ${flower.pos}`}
                aria-hidden="true"
              >
                <BlossomSvg className="w-28 h-28 sm:w-36 sm:h-36" />
              </motion.div>
            ))}

            {/* Falling petals */}
            {BURST_PETALS.map((petal) => (
              <motion.div
                key={petal.id}
                initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
                animate={{ y: '105vh', opacity: [0, 1, 1, 0], rotate: 320 }}
                transition={{ duration: 1.5, delay: petal.delay, ease: 'easeIn' }}
                style={{ left: petal.left }}
                className="absolute top-0 pointer-events-none"
                aria-hidden="true"
              >
                <PetalSvg className="w-6 h-6" color={petal.color} />
              </motion.div>
            ))}

            {/* Floating hearts */}
            {BURST_HEARTS.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{ y: '20vh', opacity: 0, scale: 0.5 }}
                animate={{ y: '-65vh', opacity: [0, 1, 1, 0], scale: 1.15 }}
                transition={{ duration: 1.4, delay: heart.delay, ease: 'easeOut' }}
                style={{ left: heart.left }}
                className="absolute bottom-1/4 pointer-events-none"
                aria-hidden="true"
              >
                <HeartSvg className={heart.size} color="#EC5B89" />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Closed Gift Envelope Card */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
        animate={
          opening
            ? shouldReduceMotion
              ? { opacity: 0.5 }
              : { scale: 1.03, y: -10, opacity: 0.95 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative w-full max-w-md rounded-[2rem] bg-white/90 border-2 border-rose-soft/45 shadow-2xl p-7 sm:p-10 text-center"
      >
        {/* Envelope Flap Decoration */}
        <motion.div
          animate={
            opening && !shouldReduceMotion
              ? { rotateX: 165, opacity: 0.4 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{ duration: 0.65 }}
          style={{ transformOrigin: 'top center' }}
          className="mx-auto mb-5 w-20 h-20 rounded-full bg-gradient-to-br from-rose-soft to-rose-deep flex items-center justify-center shadow-lg border-4 border-white"
        >
          <HeartSvg className="w-9 h-9" color="#FFFFFF" />
        </motion.div>

        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rose-deep bg-blush/80 px-3.5 py-1.5 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          {siteConfig.intro.eyebrow}
        </p>

        <h1 className="font-script text-4xl sm:text-5xl text-berry mb-2">
          {siteConfig.intro.heading.replaceAll('[NAME]', siteConfig.herName)}
        </h1>

        <p className="text-sm sm:text-base text-berry-soft mb-7 leading-relaxed">
          {siteConfig.intro.subtext.replaceAll('[YOUR NAME]', siteConfig.yourName)}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          className="w-full sm:w-auto min-h-13 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose to-rose-deep text-white font-bold text-base sm:text-lg shadow-lg shadow-rose/30 hover:brightness-105 active:scale-95 transition cursor-pointer disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
        >
          {opening ? 'Opening your gift...' : `${siteConfig.intro.buttonLabel} 💌`}
        </button>

        <p className="text-xs text-berry-muted mt-4">
          Sound on for the sweetest experience
        </p>
      </motion.div>
    </motion.div>
  );
}
