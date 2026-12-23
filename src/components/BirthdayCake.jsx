import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { siteConfig } from '../config';
import { RibbonDivider } from './SvgArtwork';

/**
 * Section 9: Interactive Birthday Cake with tappable candles to blow out.
 */
export default function BirthdayCake() {
  const shouldReduceMotion = useReducedMotion();
  const { heading, subtitle, candleCount, wishMessage, wishSubtext } =
    siteConfig.cakeSection;

  const count = Math.max(3, Math.min(7, candleCount || 5));
  const [blownOut, setBlownOut] = useState(() => Array(count).fill(false));

  const remaining = useMemo(() => blownOut.filter((b) => !b).length, [blownOut]);
  const allOut = remaining === 0;

  const fireBirthdayConfetti = () => {
    if (shouldReduceMotion) return;
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#EC5B89', '#F99BB8', '#FFE4EC', '#F6C177', '#FFFFFF'],
    });
  };

  const blowCandle = (idx) => {
    if (blownOut[idx]) return;
    const next = [...blownOut];
    next[idx] = true;
    setBlownOut(next);
    if (next.every(Boolean)) {
      fireBirthdayConfetti();
    }
  };

  const blowAll = () => {
    if (allOut) return;
    setBlownOut(Array(count).fill(true));
    fireBirthdayConfetti();
  };

  const relight = () => {
    setBlownOut(Array(count).fill(false));
  };

  return (
    <section id="birthday-cake" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
        <p className="text-sm sm:text-base text-berry-soft max-w-md mx-auto">{subtitle}</p>
        <RibbonDivider />

        <div className="dreamy-card rounded-[2rem] p-6 sm:p-10 mt-6 relative overflow-hidden">
          {/* Candles Row */}
          <div className="flex items-end justify-center gap-3 sm:gap-5 pt-6 pb-1 relative z-10">
            {blownOut.map((isOut, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowCandle(idx)}
                aria-label={isOut ? `Candle ${idx + 1} blown out` : `Blow out candle ${idx + 1}`}
                className="group relative flex flex-col items-center justify-end min-w-11 min-h-20 pt-7 pb-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep rounded-xl"
              >
                {/* Flame or Smoke Puff */}
                <AnimatePresence mode="wait">
                  {!isOut ? (
                    <motion.div
                      key="flame"
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="candle-flame absolute top-0 left-1/2 -translate-x-1/2 w-5 h-7 pointer-events-none"
                    >
                      <svg viewBox="0 0 24 34" className="w-full h-full">
                        <path
                          d="M12 2 C18 11 21 17 21 23 C21 28.5 17 32 12 32 C7 32 3 28.5 3 23 C3 17 6 11 12 2 Z"
                          fill="#F59E0B"
                        />
                        <path
                          d="M12 10 C15.5 16 17 20 17 23.5 C17 26.8 14.8 29 12 29 C9.2 29 7 26.8 7 23.5 C7 20 8.5 16 12 10 Z"
                          fill="#FEF08A"
                        />
                      </svg>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.85, y: 4, scale: 0.6 }}
                      animate={{ opacity: 0, y: -16, scale: 1.3 }}
                      transition={{ duration: 0.8 }}
                      className="absolute top-1 left-1/2 -translate-x-1/2 pointer-events-none text-berry-muted/60 text-xs font-bold"
                    >
                      ~
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Wick */}
                <div className="w-0.5 h-2.5 bg-berry rounded-full" />

                {/* Striped Candle Stick */}
                <div
                  className={`w-4 sm:w-5 h-12 sm:h-14 rounded-t-md rounded-b-sm shadow-sm border border-white/60 ${
                    idx % 2 === 0
                      ? 'bg-gradient-to-b from-rose-soft to-rose'
                      : 'bg-gradient-to-b from-champagne to-amber-300'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Layered Birthday Cake Illustration (SVG) */}
          <div className="max-w-xs sm:max-w-sm mx-auto -mt-1.5" aria-hidden="true">
            <svg viewBox="0 44 360 146" className="w-full h-auto drop-shadow-md">
              {/* Plate */}
              <ellipse cx="180" cy="172" rx="164" ry="14" fill="#FFE4EC" stroke="#F99BB8" strokeWidth="2" />
              {/* Bottom Tier */}
              <rect x="46" y="102" width="268" height="68" rx="18" fill="#F99BB8" />
              <path
                d="M46 116 Q68 134 90 116 Q112 98 134 116 Q156 134 178 116 Q200 98 222 116 Q244 134 266 116 Q288 98 314 116 L314 102 L46 102 Z"
                fill="#FFF9FA"
              />
              {/* Top Tier */}
              <rect x="78" y="48" width="204" height="58" rx="16" fill="#EC5B89" />
              {/* Top Frosting & Drips */}
              <path
                d="M78 60 Q98 76 118 60 Q138 44 158 60 Q178 76 198 60 Q218 44 238 60 Q258 76 282 60 L282 48 L78 48 Z"
                fill="#FFF5F7"
              />
              {/* Little Sprinkles & Berries */}
              <circle cx="115" cy="86" r="4" fill="#FFE4EC" />
              <circle cx="155" cy="88" r="4" fill="#F6C177" />
              <circle cx="205" cy="86" r="4" fill="#FFE4EC" />
              <circle cx="245" cy="88" r="4" fill="#F6C177" />
              <circle cx="105" cy="146" r="5" fill="#FFF9FA" />
              <circle cx="180" cy="148" r="5" fill="#D63C70" />
              <circle cx="255" cy="146" r="5" fill="#FFF9FA" />
            </svg>
          </div>

          {/* Wish Message or Controls */}
          <div className="mt-6 min-h-[96px] flex flex-col items-center justify-center">
            {allOut ? (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-3"
              >
                <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush text-rose-deep font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  All candles blown out!
                </p>
                <h3 className="font-script text-4xl sm:text-5xl text-berry">
                  {wishMessage.replaceAll('[NAME]', siteConfig.herName)}
                </h3>
                <p className="text-sm sm:text-base text-berry-soft max-w-md mx-auto">
                  {wishSubtext}
                </p>
                <button
                  type="button"
                  onClick={relight}
                  className="mt-2 min-h-11 px-5 py-2 rounded-full bg-blush/80 text-berry font-bold text-sm hover:bg-blush-deep transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Relight Candles</span>
                </button>
              </motion.div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-bold text-berry-soft inline-flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>
                    {remaining} {remaining === 1 ? 'candle' : 'candles'} still lit — tap each one!
                  </span>
                </p>
                <div>
                  <button
                    type="button"
                    onClick={blowAll}
                    className="min-h-11 px-5 py-2 rounded-full bg-blush/85 text-berry font-bold text-sm hover:bg-blush-deep transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Wind className="w-4 h-4 text-rose-deep" />
                    <span>Blow Out All Candles</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
