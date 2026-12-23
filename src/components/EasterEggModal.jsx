import React, { useEffect, useRef } from 'react';
import { Sparkles, X } from 'lucide-react';
import { siteConfig } from '../config';
import { BlossomSvg, HeartSvg } from './SvgArtwork';

/**
 * Secret Easter Egg Modal unlocked by tapping the special glowing heart 5 times.
 * Uses native <dialog> per modern web accessibility best practices.
 */
export default function EasterEggModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without `closedby="any"`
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

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="easter-egg-title"
      onClose={onClose}
      className="w-[min(92vw,460px)]"
    >
      <div className="relative rounded-3xl bg-gradient-to-b from-white via-cream to-blush p-6 sm:p-8 shadow-2xl border-2 border-rose-soft/50 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close secret note"
          className="absolute top-3 right-3 min-w-11 min-h-11 rounded-full bg-white/90 text-berry hover:bg-blush flex items-center justify-center shadow-sm cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-3">
          <BlossomSvg className="w-9 h-9" />
          <div className="w-12 h-12 rounded-full bg-rose/15 flex items-center justify-center">
            <HeartSvg className="w-7 h-7" color="#EC5B89" />
          </div>
          <BlossomSvg className="w-9 h-9" />
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-deep bg-white/80 px-3 py-1 rounded-full mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Secret Unlocked
        </p>

        <h1 id="easter-egg-title" className="font-script text-3xl sm:text-4xl text-berry mb-3">
          {siteConfig.easterEgg.title}
        </h1>

        <p className="text-sm sm:text-base text-berry-soft leading-relaxed mb-6">
          {siteConfig.easterEgg.message}
        </p>

        <form method="dialog">
          <button
            type="submit"
            autofocus
            className="min-h-11 px-6 py-2.5 rounded-full bg-gradient-to-r from-rose to-rose-deep text-white font-bold shadow-md hover:opacity-95 active:scale-95 transition cursor-pointer"
          >
            Keep This Secret ♡
          </button>
        </form>
      </div>
    </dialog>
  );
}
