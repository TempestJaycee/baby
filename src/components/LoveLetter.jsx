import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { siteConfig } from '../config';
import { HeartSvg, RibbonDivider } from './SvgArtwork';

/**
 * Section 7: Love Letter — closed envelope that opens on tap and types out the letter.
 */
export default function LoveLetter() {
  const shouldReduceMotion = useReducedMotion();
  const {
    heading,
    subtitle,
    buttonLabel,
    greeting,
    paragraphs,
    signOff,
    signature,
    postscript,
  } = siteConfig.loveLetter;

  const fullText = useMemo(
    () =>
      [
        greeting.replaceAll('[NAME]', siteConfig.herName),
        ...paragraphs,
        `${signOff}\n${signature.replaceAll('[YOUR NAME]', siteConfig.yourName)}`,
        postscript,
      ].join('\n\n'),
    [greeting, paragraphs, signOff, signature, postscript]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const effectiveCharCount = shouldReduceMotion ? fullText.length : charCount;
  const isTypingDone = effectiveCharCount >= fullText.length;

  useEffect(() => {
    if (!isOpen || shouldReduceMotion) return undefined;
    if (charCount >= fullText.length) return undefined;

    const timer = setTimeout(() => {
      setCharCount((prev) => Math.min(fullText.length, prev + 2));
    }, 22);

    return () => clearTimeout(timer);
  }, [isOpen, charCount, fullText, shouldReduceMotion]);

  const visibleText = fullText.slice(0, effectiveCharCount);

  return (
    <section id="love-letter" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-lg mx-auto">{subtitle}</p>
          <RibbonDivider />
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              className="max-w-lg mx-auto"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-full rounded-[2rem] dreamy-card p-7 sm:p-10 text-center relative overflow-hidden group cursor-pointer hover:shadow-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
              >
                {/* Envelope V Flap SVG */}
                <div
                  className="mx-auto mb-5 w-44 h-28 rounded-2xl bg-gradient-to-b from-blush to-blush-deep/80 border border-rose-soft/50 relative flex items-center justify-center shadow-inner overflow-hidden"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 180 112" className="absolute inset-0 w-full h-full">
                    <path
                      d="M0 0 L90 66 L180 0"
                      fill="#FFF9FA"
                      opacity="0.7"
                      stroke="#F99BB8"
                      strokeWidth="2"
                    />
                  </svg>
                  <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-rose to-rose-deep flex items-center justify-center shadow-md border-2 border-white group-hover:scale-110 transition-transform">
                    <HeartSvg className="w-5 h-5" color="#FFFFFF" />
                  </div>
                </div>

                <h3 className="font-script text-3xl sm:text-4xl text-berry mb-2">
                  {greeting.replaceAll('[NAME]', siteConfig.herName)}
                </h3>
                <p className="text-sm text-berry-soft mb-5">
                  Sealed with love by {siteConfig.yourName}
                </p>

                <span className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-gradient-to-r from-rose to-rose-deep text-white font-bold text-sm shadow-md">
                  <MailOpen className="w-4 h-4" />
                  <span>{buttonLabel}</span>
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="open-letter"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="rounded-[2rem] bg-white/95 border border-rose-soft/45 shadow-2xl p-6 sm:p-10 relative"
            >
              <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-blush">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-deep">
                  <Sparkles className="w-4 h-4" />
                  From my heart
                </span>
                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={() => setCharCount(fullText.length)}
                    className="min-h-9 px-3 py-1 rounded-full bg-blush/80 text-xs font-bold text-berry hover:bg-blush cursor-pointer"
                  >
                    Read Full Letter
                  </button>
                )}
              </div>

              <div className="whitespace-pre-line text-base sm:text-lg text-berry leading-relaxed font-body min-h-[220px]">
                {visibleText}
                {!isTypingDone && (
                  <span
                    className="inline-block w-0.5 h-5 bg-rose ml-1 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
