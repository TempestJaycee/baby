import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Top scroll progress bar showing how far through the birthday gift she has scrolled.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1.5 z-40 bg-blush/50 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-rose-soft via-rose to-rose-deep rounded-r-full"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
}
