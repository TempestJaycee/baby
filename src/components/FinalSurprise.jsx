import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Sparkles } from 'lucide-react';
import { siteConfig } from '../config';
import { BlossomSvg, HeartSvg, RibbonDivider } from './SvgArtwork';

/**
 * Section 10: Final Surprise — button revealing the closing birthday message
 * with a burst of hearts, flowers, and confetti.
 */
export default function FinalSurprise() {
  const shouldReduceMotion = useReducedMotion();
  const { heading, buttonLabel, title, message, signature } = siteConfig.finalSurprise;
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    if (!shouldReduceMotion) {
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.72 },
        colors: ['#EC5B89', '#F99BB8', '#FFE4EC', '#F6C177', '#D63C70'],
      });
    }
  };

  return (
    <section id="final-surprise" className="py-16 sm:py-24 px-4 sm:px-6 pb-28 relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
        <RibbonDivider />

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="surprise-cta"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mt-8"
            >
              <button
                type="button"
                onClick={handleReveal}
                className="min-h-14 px-8 py-4 rounded-full bg-gradient-to-r from-rose via-rose-deep to-rose text-white font-extrabold text-base sm:text-lg shadow-xl shadow-rose/35 hover:brightness-105 active:scale-95 transition cursor-pointer inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-deep"
              >
                <Gift className="w-5 h-5" />
                <span>{buttonLabel}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="surprise-card"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 dreamy-card rounded-[2rem] p-7 sm:p-11 relative overflow-hidden"
            >
              {/* Blooming corner flowers & hearts */}
              <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
                <BlossomSvg className="w-10 h-10" />
                <div className="w-12 h-12 rounded-full bg-rose/15 flex items-center justify-center">
                  <HeartSvg className="w-7 h-7" color="#EC5B89" />
                </div>
                <BlossomSvg className="w-10 h-10" />
              </div>

              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-rose-deep bg-blush px-3.5 py-1 rounded-full mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Forever & Always
              </p>

              <h3 className="font-script text-4xl sm:text-5xl text-berry mb-4 leading-tight">
                {title.replaceAll('[NAME]', siteConfig.herName)}
              </h3>

              <p className="text-base sm:text-lg text-berry-soft leading-relaxed max-w-xl mx-auto mb-6">
                {message}
              </p>

              <p className="font-script text-2xl sm:text-3xl text-rose-deep">
                {signature.replaceAll('[YOUR NAME]', siteConfig.yourName)}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-14 text-xs text-berry-muted">
          Made with love for {siteConfig.herName} • {siteConfig.herBirthday}
        </footer>
      </div>
    </section>
  );
}
