import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CuteTeddySvg, HeartSvg, PetalSvg } from './SvgArtwork';

// Intentionally lightweight particle counts for smooth mid-range phone performance
const FLOATING_HEARTS = [
  { id: 'fh-1', left: '6%', size: 'w-4 h-4', delay: 0, duration: 14, color: '#F99BB8' },
  { id: 'fh-2', left: '22%', size: 'w-5 h-5', delay: 3, duration: 16, color: '#EC5B89' },
  { id: 'fh-3', left: '48%', size: 'w-3.5 h-3.5', delay: 6, duration: 13, color: '#F47296' },
  { id: 'fh-4', left: '72%', size: 'w-5 h-5', delay: 2, duration: 15, color: '#F99BB8' },
  { id: 'fh-5', left: '89%', size: 'w-4 h-4', delay: 5, duration: 17, color: '#EC5B89' },
];

const FALLING_PETALS = [
  { id: 'fp-1', left: '12%', delay: 1, duration: 13, color: '#FFCADB' },
  { id: 'fp-2', left: '34%', delay: 4, duration: 15, color: '#F9A8C4' },
  { id: 'fp-3', left: '58%', delay: 0.5, duration: 14, color: '#FFD6E4' },
  { id: 'fp-4', left: '80%', delay: 3.5, duration: 16, color: '#F9A8C4' },
  { id: 'fp-5', left: '93%', delay: 6.5, duration: 12, color: '#FFCADB' },
];

/**
 * Lightweight ambient floating hearts, falling petals, and soft SVG teddy accents.
 * Automatically disabled when the user prefers reduced motion.
 */
export default function AmbientEffects() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Floating Hearts */}
      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute -bottom-10 opacity-30"
          style={{ left: heart.left }}
          animate={{
            y: ['0vh', '-112vh'],
            x: [0, 14, -12, 6, 0],
            opacity: [0, 0.35, 0.3, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <HeartSvg className={heart.size} color={heart.color} />
        </motion.div>
      ))}

      {/* Falling Petals */}
      {FALLING_PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute -top-10 opacity-45"
          style={{ left: petal.left }}
          animate={{
            y: ['0vh', '112vh'],
            x: [0, -18, 22, -10, 0],
            rotate: [0, 140, 260, 360],
            opacity: [0, 0.55, 0.45, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <PetalSvg className="w-5 h-5" color={petal.color} />
        </motion.div>
      ))}

      {/* Subtle floating SVG teddy bears on larger screens */}
      <motion.div
        className="hidden md:block absolute top-[28%] left-4 opacity-25"
        animate={{ y: [0, -12, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <CuteTeddySvg className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="hidden md:block absolute top-[62%] right-4 opacity-25"
        animate={{ y: [0, 12, 0], rotate: [4, -4, 4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <CuteTeddySvg className="w-16 h-16" />
      </motion.div>
    </div>
  );
}
