import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Ticket } from 'lucide-react';
import { siteConfig } from '../config';
import { HeartSvg, RibbonDivider } from './SvgArtwork';

const STORAGE_KEY = 'birthday_gift_claimed_coupons_v1';

/**
 * Section 8: Love Coupons — tear-off coupons that stamp "Claimed" once tapped.
 */
export default function LoveCoupons() {
  const { heading, subtitle, coupons } = siteConfig.couponsSection;
  const [claimed, setClaimed] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(claimed));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [claimed]);

  const claimCoupon = (id) => {
    setClaimed((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const claimedCount = coupons.filter((c) => claimed[c.id]).length;

  return (
    <section id="love-coupons" className="py-14 sm:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-script text-4xl sm:text-5xl text-berry mb-2">{heading}</h2>
          <p className="text-sm sm:text-base text-berry-soft max-w-lg mx-auto">{subtitle}</p>
          <RibbonDivider />
          {claimedCount > 0 && (
            <button
              type="button"
              onClick={() => setClaimed({})}
              className="mt-2 min-h-10 px-4 py-1.5 rounded-full bg-white/90 border border-rose-soft/45 text-xs font-bold text-berry-muted hover:text-berry hover:bg-blush transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Coupons ({claimedCount} claimed)</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {coupons.map((coupon) => {
            const isClaimed = Boolean(claimed[coupon.id]);
            return (
              <button
                key={coupon.id}
                type="button"
                onClick={() => claimCoupon(coupon.id)}
                aria-pressed={isClaimed}
                className={`group text-left rounded-3xl overflow-hidden transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep ${
                  isClaimed
                    ? 'bg-blush/60 border-2 border-rose/40 opacity-90 shadow-md'
                    : 'dreamy-card hover:-translate-y-0.5 hover:shadow-xl'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-stretch">
                  {/* Main Ticket Body */}
                  <div className="flex-1 p-5 sm:p-6 relative">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-deep bg-blush px-2.5 py-1 rounded-full">
                        <Ticket className="w-3.5 h-3.5" />
                        {coupon.badge}
                      </span>
                      <span className="text-[11px] font-mono text-berry-muted">{coupon.code}</span>
                    </div>

                    <h3 className="font-script text-2xl sm:text-3xl text-berry mb-1.5">
                      {coupon.title}
                    </h3>
                    <p className="text-sm text-berry-soft leading-relaxed mb-3">
                      {coupon.description}
                    </p>
                    <p className="text-xs font-semibold text-berry-muted">
                      Valid: {coupon.validUntil}
                    </p>
                  </div>

                  {/* Tear-off Stub */}
                  <div className="sm:w-36 p-4 sm:p-5 bg-gradient-to-br from-blush/70 to-blush-deep/50 coupon-divider sm:border-t-0 coupon-divider-vertical flex sm:flex-col items-center justify-between sm:justify-center gap-2 text-center">
                    {isClaimed ? (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-deep text-white text-xs font-extrabold tracking-wide shadow-sm rotate-[-4deg]">
                        <Check className="w-3.5 h-3.5" />
                        CLAIMED
                      </span>
                    ) : (
                      <>
                        <HeartSvg className="w-6 h-6" color="#EC5B89" />
                        <span className="text-xs font-extrabold text-rose-deep uppercase tracking-wide">
                          Tap to Claim
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
