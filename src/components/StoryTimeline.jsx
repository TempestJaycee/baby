import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { siteConfig } from '../config';
import SmartImage from './SmartImage';
import { HeartSvg, RibbonDivider } from './SvgArtwork';

/**
 * Section 3: Our Story — vertical timeline of memories animating in on scroll.
 */
export default function StoryTimeline() {
  const shouldReduceMotion = useReducedMotion();
  const { heading, subtitle, entries } = siteConfig.storySection;

  return (
    <section id="our-story" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-lg mx-auto">{subtitle}</p>
          <RibbonDivider />
        </div>

        <div className="relative">
          {/* Vertical ribbon line */}
          <div
            className="absolute left-5 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-rose-soft/30 via-rose to-rose-soft/30 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-12">
            {entries.map((entry, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.article
                  key={entry.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 28 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isRight ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Heart Node on Timeline */}
                  <div
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-9 h-9 rounded-full bg-white border-2 border-rose shadow-md flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <HeartSvg className="w-4 h-4" color="#EC5B89" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2rem)] pl-14 md:pl-0 ${
                      isRight ? 'md:pl-4' : 'md:pr-4'
                    }`}
                  >
                    <div className="dreamy-card rounded-3xl overflow-hidden">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-blush/50">
                        <SmartImage
                          src={entry.photo}
                          alt={entry.title}
                          fallbackTitle={entry.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-5 sm:p-6">
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-rose-deep bg-blush/80 px-3 py-1 rounded-full mb-2.5">
                          {entry.date}
                        </span>
                        <h3 className="font-script text-2xl sm:text-3xl text-berry mb-2">
                          {entry.title}
                        </h3>
                        <p className="text-sm sm:text-base text-berry-soft leading-relaxed mb-3">
                          {entry.story}
                        </p>
                        {entry.location && (
                          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-berry-muted">
                            <MapPin className="w-3.5 h-3.5 text-rose" />
                            <span>{entry.location}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
