import { useState } from 'react';
import { HERO_BANNER_IMAGE } from '../data/samples';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-3 pb-2">
      <div className="relative bg-white rounded-2xl border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.07)] overflow-hidden">
        <div className="relative w-full aspect-[16/7] min-h-[240px] sm:min-h-[340px] lg:min-h-[430px] bg-white">
          {!imgError ? (
            <img
              src={HERO_BANNER_IMAGE}
              alt="Smiling woman holding rose-pink perfume bottle alongside luxury beauty, fragrance, and tumbler samples"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-white via-pink-50 to-pink-100" />
          )}

          {/* Positioned over the lower-right splash just like SampleHub */}
          <div className="hidden md:flex flex-col items-center text-center absolute right-4 lg:right-10 bottom-4 lg:bottom-6 w-[60%] lg:w-[56%] pointer-events-none">
            <div className="px-6 py-3.5 rounded-2xl bg-[#DB2777]/90 backdrop-blur-[2px] shadow-lg">
              <h1 className="font-display text-2xl lg:text-[2.15rem] font-extrabold uppercase tracking-tight text-white leading-[1.08] drop-shadow-xs">
                CHOOSE A FREE PRODUCT
              </h1>
              <p className="font-display text-base lg:text-xl font-bold uppercase tracking-wide text-pink-50 mt-0.5">
                WITH ZERO OBLIGATIONS
              </p>
            </div>

            <div className="mt-2.5 bg-white/95 backdrop-blur-xs px-5 py-2 rounded-xl shadow-xs">
              <p className="text-base lg:text-xl font-bold text-[#111827] leading-snug">
                First-time visitors qualify for a complimentary{' '}
                <span className="text-[#DB2777] underline decoration-2 underline-offset-4">
                  item of their choice.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="md:hidden p-5 text-center bg-white border-t border-gray-100 space-y-2">
          <div className="bg-[#DB2777] text-white rounded-xl px-4 py-3">
            <h1 className="font-display text-xl font-extrabold uppercase tracking-tight leading-tight">
              CHOOSE A FREE PRODUCT
            </h1>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-pink-50 mt-0.5">
              WITH ZERO OBLIGATIONS
            </p>
          </div>
          <p className="text-sm font-bold text-[#111827] pt-1">
            First-time visitors qualify for a complimentary{' '}
            <span className="text-[#DB2777] underline decoration-2 underline-offset-4">
              item of their choice.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
