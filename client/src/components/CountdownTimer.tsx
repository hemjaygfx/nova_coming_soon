import { useEffect, useState } from 'react';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [time, setTime] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      // Set launch date to 30 days from now
      const launchDate = new Date();
      launchDate.setDate(launchDate.getDate() + 30);

      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      if (distance > 0) {
        setTime({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / 1000 / 60) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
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
