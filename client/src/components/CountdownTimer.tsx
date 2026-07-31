
import { useEffect, useRef, useState } from 'react';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CYCLE_DAYS = 30;
const CYCLE_MS = CYCLE_DAYS * 24 * 60 * 60 * 1000;

export default function CountdownTimer() {
  const [time, setTime] = useState<CountdownTime>({
    days: CYCLE_DAYS,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Anchor the cycle start once when the component first mounts.
  // Every tick measures elapsed time against this fixed point, so the
  // countdown actually decreases instead of resetting itself each second.
  const cycleStartRef = useRef<number>(Date.now());

  useEffect(() => {
    const calculateTime = () => {
      const elapsed = Math.max(0, Date.now() - cycleStartRef.current);
      // Wrapping with modulo means that once a 30-day cycle ends, it
      // automatically restarts from 30 days again, forever, with no
      // extra "reset" logic needed.
      const remainderInCycle = elapsed % CYCLE_MS;
      const distance = CYCLE_MS - remainderInCycle;

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / 1000 / 60) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg blur-lg" />
        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-purple-500/30 rounded-lg px-4 py-3 min-w-[70px] md:min-w-[90px]">
          <div className="text-2xl md:text-4xl font-bold text-white font-space-grotesk">
            {String(value).padStart(2, '0')}
          </div>
        </div>
      </div>
      <span className="text-xs md:text-sm text-slate-400 mt-2 uppercase tracking-wider font-medium">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center items-center gap-3 md:gap-6">
      <TimeUnit value={time.days} label="Days" />
      <div className="text-2xl md:text-4xl text-purple-400 font-bold">:</div>
      <TimeUnit value={time.hours} label="Hours" />
      <div className="text-2xl md:text-4xl text-purple-400 font-bold">:</div>
      <TimeUnit value={time.minutes} label="Minutes" />
      <div className="text-2xl md:text-4xl text-purple-400 font-bold">:</div>
      <TimeUnit value={time.seconds} label="Seconds" />
    </div>
  );
}