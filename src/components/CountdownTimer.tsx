interface CountdownTimerProps {
  secondsLeft: number;
}

export function CountdownTimer({ secondsLeft }: CountdownTimerProps) {
  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const groups = [
    String(days).padStart(2, '0'),
    String(hours).padStart(2, '0'),
    String(mins).padStart(2, '0'),
    String(secs).padStart(2, '0'),
  ];

  return (
    <div
      className="py-6 sm:py-8 flex items-center justify-center gap-1.5 sm:gap-2.5 select-none"
      aria-label={`Offer expires in ${groups[0]} days ${groups[1]} hours ${groups[2]} minutes ${groups[3]} seconds`}
    >
      {groups.map((pair, groupIdx) => (
        <div key={groupIdx} className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center gap-1 sm:gap-1.5">
            {pair.split('').map((digit, digitIdx) => (
              <div
                key={digitIdx}
                className="w-9 h-12 sm:w-14 sm:h-[4.75rem] rounded-lg bg-[#0A0A0D] text-[#F472B6] font-mono-tabular font-extrabold text-2xl sm:text-5xl flex items-center justify-center shadow-sm"
              >
                {digit}
              </div>
            ))}
          </div>

          {groupIdx < groups.length - 1 && (
            <span className="text-[#111827] font-extrabold text-2xl sm:text-4xl leading-none px-0.5">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
