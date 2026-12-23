import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteConfig } from '../config';
import SmartImage from './SmartImage';
import { RibbonDivider } from './SvgArtwork';

/**
 * Section 4: Memory Gallery — tilted Polaroid cards + native <dialog> lightbox
 * with keyboard navigation and touch swipe support on phones.
 */
export default function MemoryGallery() {
  const shouldReduceMotion = useReducedMotion();
  const { heading, subtitle, photos } = siteConfig.gallerySection;
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  // Fallback click-outside dismissal for browsers without `closedby`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const showPrev = () => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + photos.length) % photos.length));
  };

  const showNext = () => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % photos.length));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
  };

  return (
    <section id="memory-gallery" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-lg mx-auto">{subtitle}</p>
          <RibbonDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {photos.map((item, idx) => {
            const tilt = shouldReduceMotion ? 0 : item.tilt ?? (idx % 2 === 0 ? -2 : 2);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                style={{ rotate: `${tilt}deg` }}
                className="group text-left bg-white p-3.5 pb-5 rounded-xl shadow-lg shadow-rose/15 border border-blush-deep/60 transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
              >
                {/* Decorative Washi Tape */}
                <div
                  className="mx-auto -mt-5 mb-2 w-16 h-4 rounded-sm bg-blush/90 border border-rose-soft/30 shadow-xs"
                  aria-hidden="true"
                />

                <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-cream-warm">
                  <SmartImage
                    src={item.photo}
                    alt={item.caption}
                    fallbackTitle={item.date || 'Memory Frame'}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="pt-3 px-1">
                  <p className="font-hand text-xl text-berry leading-snug line-clamp-2">
                    {item.caption}
                  </p>
                  <p className="text-xs font-semibold text-berry-muted mt-1">{item.date}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-caption"
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        className="w-[min(94vw,660px)]"
      >
        {activePhoto && (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border-2 border-blush-deep/80 relative"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo"
              autofocus
              className="absolute top-3 right-3 z-20 min-w-11 min-h-11 rounded-full bg-white/95 text-berry border border-rose-soft/40 shadow-md flex items-center justify-center hover:bg-blush cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-warm mb-4">
              <SmartImage
                src={activePhoto.photo}
                alt={activePhoto.caption}
                fallbackTitle={activePhoto.date || 'Memory'}
                eager
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center px-2 mb-4">
              <h1
                id="lightbox-caption"
                className="font-hand text-2xl sm:text-3xl text-berry leading-snug"
              >
                {activePhoto.caption}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-berry-muted mt-1">
                {activePhoto.date} • Frame {activeIndex + 1} of {photos.length}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={showPrev}
                className="min-h-11 px-4 py-2 rounded-full bg-blush/80 text-berry font-bold text-sm inline-flex items-center gap-1.5 hover:bg-blush-deep cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs text-berry-muted hidden sm:inline">
                Swipe or use arrow keys
              </span>

              <button
                type="button"
                onClick={showNext}
                className="min-h-11 px-4 py-2 rounded-full bg-blush/80 text-berry font-bold text-sm inline-flex items-center gap-1.5 hover:bg-blush-deep cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
