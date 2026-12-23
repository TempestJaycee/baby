import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CalendarHeart, Sparkles } from 'lucide-react';
import { siteConfig } from '../config';
import { formatWithHerName, getElapsedDuration, parseSafeDate } from '../utils/date';
import { BlossomSvg, HeartSvg, RibbonDivider } from './SvgArtwork';

/**
 * Section 2: Hero with animated birthday reveal, live relationship timer,
 * and a hidden 5-tap secret heart Easter egg.
 */
export default function HeroSection({ onUnlockEasterEgg }) {
  const shouldReduceMotion = useReducedMotion();
  const anniversary = useMemo(() => parseSafeDate(siteConfig.anniversaryDate), []);
  const [elapsed, setElapsed] = useState(() => getElapsedDuration(anniversary));
  const [secretTaps, setSecretTaps] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(getElapsedDuration(anniversary));
    }, 1000);
    return () => clearInterval(timer);
  }, [anniversary]);

  const handleSecretHeartTap = () => {
    const next = secretTaps + 1;
    if (next >= siteConfig.easterEgg.triggerTaps) {
      setSecretTaps(0);
      if (!shouldReduceMotion) {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.4 },
          colors: ['#EC5B89', '#F99BB8', '#FFE4EC', '#F6C177'],
        });
      }
      onUnlockEasterEgg?.();
    } else {
      setSecretTaps(next);
    }
  };

  const timeUnits = [
    { label: 'Days', value: elapsed.days },
    { label: 'Hours', value: String(elapsed.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(elapsed.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(elapsed.seconds).padStart(2, '0') },
  ];

  const heroTitle = formatWithHerName(siteConfig.hero.title, siteConfig.herName);

  return (
    <section
      id="hero"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Decorative Blossom + Badge */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-rose-soft/45 shadow-sm text-xs sm:text-sm font-bold text-rose-deep mb-5"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{siteConfig.hero.badge.replaceAll('[MONTH DAY, YEAR OF BIRTH]', siteConfig.herBirthday)}</span>
        </motion.div>

        {/* Main Animated Headline */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="hidden sm:block absolute -top-6 left-6 opacity-75 pointer-events-none" aria-hidden="true">
            <BlossomSvg className="w-12 h-12" />
          </div>
          <div className="hidden sm:block absolute -top-4 right-6 opacity-75 pointer-events-none" aria-hidden="true">
            <BlossomSvg className="w-10 h-10" />
          </div>

          <h1 className="font-script text-5xl sm:text-6xl md:text-7xl text-berry leading-[1.12] tracking-tight mb-4">
            {heroTitle}
          </h1>
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="text-base sm:text-lg text-berry-soft max-w-xl mx-auto leading-relaxed mb-8"
        >
          {siteConfig.hero.subtitle}
        </motion.p>

        {/* Secret 5-tap Easter Egg Heart */}
        <div className="flex justify-center mb-8">
          <button
            type="button"
            onClick={handleSecretHeartTap}
            aria-label="Special glowing heart"
            title="A special heart..."
            className="min-w-12 min-h-12 px-4 py-2 rounded-full bg-white/80 border border-rose-soft/40 shadow-sm inline-flex items-center gap-2 hover:bg-blush/70 active:scale-90 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
          >
            <HeartSvg
              className={`w-6 h-6 transition-transform ${
                secretTaps > 0 ? 'scale-110' : ''
              }`}
              color="#EC5B89"
            />
            {secretTaps > 0 && (
              <span className="text-xs font-bold text-rose-deep">
                {secretTaps}/{siteConfig.easterEgg.triggerTaps}
              </span>
            )}
          </button>
        </div>

        {/* Live Counter Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="dreamy-card rounded-3xl p-5 sm:p-8 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 text-rose-deep font-bold text-xs sm:text-sm uppercase tracking-wider mb-4">
            <CalendarHeart className="w-4 h-4 shrink-0" />
            <span>{siteConfig.hero.counterHeading}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl bg-gradient-to-b from-cream to-blush/70 border border-rose-soft/30 py-3.5 px-2 shadow-inner"
              >
                <div className="text-2xl sm:text-4xl font-extrabold text-berry tabular-nums">
                  {unit.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-berry-muted mt-0.5">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-berry-muted mt-4">
            Anniversary: {siteConfig.anniversaryLabel}
          </p>
        </motion.div>

        <RibbonDivider />
      </div>
    </section>
  );
}
