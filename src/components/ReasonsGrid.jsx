import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { siteConfig } from '../config';
import { HeartSvg, RibbonDivider } from './SvgArtwork';

/**
 * Section 6: Reasons I Love You — accessible tap-to-flip cards.
 */
export default function ReasonsGrid() {
  const { heading, subtitle, cards } = siteConfig.reasonsSection;
  const [flippedIds, setFlippedIds] = useState({});

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFlipped = cards.every((c) => flippedIds[c.id]);

  const toggleAll = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next = {};
      cards.forEach((c) => {
        next[c.id] = true;
      });
      setFlippedIds(next);
    }
  };

  return (
    <section id="reasons" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-lg mx-auto">{subtitle}</p>
          <RibbonDivider />
          <button
            type="button"
            onClick={toggleAll}
            className="mt-2 min-h-10 px-4 py-1.5 rounded-full bg-white/90 border border-rose-soft/45 text-xs font-bold text-rose-deep shadow-xs hover:bg-blush transition cursor-pointer inline-flex items-center gap-1.5"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{allFlipped ? 'Hide All Reasons' : 'Flip All Cards'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {cards.map((card, idx) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            return (
              <div key={card.id} className="flip-perspective h-56 sm:h-60">
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${card.title} — ${isFlipped ? card.reason : 'Tap to reveal reason'}`}
                  className="w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-deep rounded-3xl"
                >
                  <div className={`flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* Front Face */}
                    <div className="flip-face dreamy-card rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-white via-cream to-blush/80">
                      <span className="text-xs font-bold uppercase tracking-widest text-rose-deep bg-blush px-3 py-1 rounded-full mb-3">
                        {card.tag || `Reason 0${idx + 1}`}
                      </span>
                      <div className="w-12 h-12 rounded-full bg-rose/10 flex items-center justify-center mb-3">
                        <HeartSvg className="w-6 h-6" color="#EC5B89" />
                      </div>
                      <h3 className="font-script text-3xl text-berry mb-1">{card.title}</h3>
                      <span className="text-xs font-semibold text-berry-muted mt-2">
                        Tap to reveal ♡
                      </span>
                    </div>

                    {/* Back Face */}
                    <div className="flip-face flip-face-back rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-rose to-rose-deep text-white shadow-xl border border-white/30">
                      <HeartSvg className="w-6 h-6 mb-3 opacity-90" color="#FFFFFF" />
                      <p className="text-sm sm:text-base font-medium leading-relaxed">
                        {card.reason}
                      </p>
                      <span className="text-[11px] opacity-80 mt-4">Tap to flip back</span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
