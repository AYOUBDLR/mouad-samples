import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LIVE_CLAIMS } from '../data/samples';

export function LiveClaimToast() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % LIVE_CLAIMS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const event = LIVE_CLAIMS[index];

  return (
    <div
      aria-live="polite"
      className="fixed top-[4.25rem] left-1/2 -translate-x-1/2 z-30 pointer-events-none"
    >
      <div className="inline-flex items-center gap-2 bg-white border-2 border-[#34D399] rounded-full px-4 py-1.5 shadow-md whitespace-nowrap">
        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm text-[#111827]">
          <strong className="font-bold">{event.name}</strong> just claimed a sample!
        </span>
      </div>
    </div>
  );
}
