import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HeartSvg } from './SvgArtwork';

const MAX_PARTICLES = 12;
const COLORS = ['#EC5B89', '#F47296', '#F99BB8', '#D63C70'];

/**
 * Desktop cursor heart trail + mobile tap heart burst.
 * Capped at MAX_PARTICLES and skipped under reduced-motion preferences.
 */
export default function CursorHeartTrail() {
  const shouldReduceMotion = useReducedMotion();
  const [particles, setParticles] = useState([]);
  const lastMoveRef = useRef(0);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    const addParticle = (x, y, dx, dy, scale = 1) => {
      const id = nextIdRef.current++;
      const color = COLORS[id % COLORS.length];
      setParticles((prev) => [
        ...prev.slice(-(MAX_PARTICLES - 1)),
        { id, x, y, dx, dy, scale, color },
      ]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((item) => item.id !== id));
      }, 750);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastMoveRef.current < 90) return;
      lastMoveRef.current = now;
      addParticle(
        e.clientX,
        e.clientY,
        (Math.random() - 0.5) * 20,
        -24 - Math.random() * 14,
        0.75 + Math.random() * 0.35
      );
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === 'mouse') return;
      // Touch tap heart burst on phones/tablets
      const angles = [-0.9, -0.35, 0.35, 0.9];
      angles.forEach((angle, idx) => {
        const dist = 26 + idx * 6;
        addParticle(
          e.clientX,
          e.clientY,
          Math.sin(angle) * dist,
          -Math.cos(angle) * dist - 8,
          0.9
        );
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.9, scale: 0.4, x: p.x - 8, y: p.y - 8 }}
            animate={{
              opacity: 0,
              scale: p.scale,
              x: p.x - 8 + p.dx,
              y: p.y - 8 + p.dy,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute top-0 left-0"
          >
            <HeartSvg className="w-4 h-4" color={p.color} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
