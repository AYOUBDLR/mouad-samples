/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import { HERO_ARTWORK_SRC, OFFER_REDIRECT_URL } from './data/offer';

const STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3–5 Recommended Deals',
  'Claim Reward in your Email',
];

export default function App() {
  const [imgError, setImgError] = useState(false);
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;

  return (
    <div className="min-h-screen w-full triangle-backdrop flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <main className="w-full max-w-[540px] bg-white rounded-[28px] shadow-[0_14px_45px_rgba(68,28,24,0.08)] border border-[#F1E8E6] overflow-hidden">
        {/* Top full-bleed studio reward photo inside card */}
        <div className="bg-[#FFF4F2] overflow-hidden">
          {!imgError ? (
            <img
              src={HERO_ARTWORK_SRC}
              alt="White $500 Shopping Reward card surrounded by colorful unbranded interlocking building bricks, brick towers, a yellow dump truck, and a mini red-roofed house"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full aspect-[3/2] object-cover object-center block"
            />
          ) : (
            <div className="w-full aspect-[3/2] flex flex-col items-center justify-center gap-2 bg-[#FFF4F2] text-[#6E0D08]">
              <Gift className="w-12 h-12" aria-hidden="true" />
              <span className="font-display text-2xl font-extrabold">$500 Reward</span>
            </div>
          )}
        </div>

        {/* Offer details, 4-step box, and Continue CTA */}
        <div className="px-6 sm:px-9 pt-7 pb-8 sm:pb-9 space-y-6">
          <div className="space-y-1.5">
            <h1 className="font-display text-[2rem] sm:text-[2.25rem] font-extrabold tracking-tight text-[#6E0D08] leading-tight">
              $500 Reward
            </h1>
            <p className="text-[17px] sm:text-lg font-medium text-[#4A5E73] leading-snug">
              Shopping spree reward worth $500
            </p>
            <p className="text-xs sm:text-[13px] text-[#7C8B9B] pt-0.5">
              Terms and eligibility requirements apply.
            </p>
          </div>

          <ol
            aria-label="How to claim your reward"
            className="bg-[#F8FAFC] border border-[#E6EAF0] rounded-2xl px-5 sm:px-6 py-5 space-y-3.5"
          >
            {STEPS.map((label, index) => (
              <li key={label} className="flex items-center gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#B91C1C] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {index + 1}
                </span>
                <span className="text-[15px] sm:text-base font-medium text-[#1E293B] leading-snug">
                  {label}
                </span>
              </li>
            ))}
          </ol>

          <a
            href={OFFER_REDIRECT_URL}
            target={isEmbedded ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="w-full min-h-[54px] px-6 py-3.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] active:bg-[#7F1D1D] text-white text-[17px] font-bold transition-colors duration-150 flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(185,28,28,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <span>Continue</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
