import React from 'react';
import { motion } from 'framer-motion';
import { useCountdown } from '../../hooks/useCountdown';

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-f1-dark border border-f1-border flex items-center justify-center overflow-hidden">
          <motion.span
            key={value}
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="font-display font-black text-2xl sm:text-3xl text-white"
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        </div>
        <div className="absolute -top-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-f1-red to-transparent opacity-50" />
      </div>
      <span className="text-[10px] sm:text-xs text-f1-muted uppercase tracking-[0.2em] mt-2 font-medium">{label}</span>
    </div>
  );
}

export default function CountdownTimer({ race }) {
  const { days, hours, minutes, seconds, passed } = useCountdown(race?.date, race?.time);

  if (!race) return null;

  if (passed) {
    return (
      <div className="text-center py-6">
        <div className="text-f1-muted text-sm">This race has already taken place</div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <CountdownUnit value={days} label="Days" />
        <span className="text-f1-red font-bold text-2xl mb-6 animate-pulse-glow">:</span>
        <CountdownUnit value={hours} label="Hours" />
        <span className="text-f1-red font-bold text-2xl mb-6 animate-pulse-glow">:</span>
        <CountdownUnit value={minutes} label="Mins" />
        <span className="text-f1-red font-bold text-2xl mb-6 animate-pulse-glow">:</span>
        <CountdownUnit value={seconds} label="Secs" />
      </div>
    </div>
  );
}
