import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { siteConfig } from '../config';
import { CuteTeddySvg, HeartSvg } from './SvgArtwork';

/**
 * Cute interactive teddy bear companion in the bottom-left corner.
 * Tapping makes him wave his paw and say a sweet message!
 */
export default function TeddyCompanion() {
  const shouldReduceMotion = useReducedMotion();
  const [msgIndex, setMsgIndex] = useState(-1);
  const [waving, setWaving] = useState(false);

  const messages = siteConfig.teddyMessages;
  const activeMessage = msgIndex >= 0 ? messages[msgIndex % messages.length] : null;

  const handleTap = () => {
    setWaving(true);
    setMsgIndex((prev) => (prev + 1) % messages.length);
    setTimeout(() => setWaving(false), 750);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start">
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            key={msgIndex}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="mb-2.5 max-w-[235px] sm:max-w-[270px] rounded-2xl rounded-bl-sm bg-white/95 border border-rose-soft/50 shadow-lg p-3.5 pr-8 relative text-left"
          >
            <button
              type="button"
              onClick={() => setMsgIndex(-1)}
              aria-label="Close teddy message"
              className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full flex items-center justify-center text-berry-muted hover:bg-blush/70 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-xs sm:text-sm font-semibold text-berry leading-relaxed">
              {activeMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleTap}
        aria-label="Tap teddy bear for a sweet message"
        className="group relative min-h-12 min-w-12 w-14 h-14 rounded-full dreamy-card flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
      >
        <CuteTeddySvg className="w-11 h-11" waving={waving} />
        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose text-white flex items-center justify-center shadow-sm">
          <HeartSvg className="w-3 h-3" color="#FFFFFF" />
        </span>
      </button>
    </div>
  );
}
