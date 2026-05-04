import { useState, useEffect } from 'react';
import { getTimeUntil } from '../utils/formatters';

export function useCountdown(dateStr, timeStr) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: true });

  useEffect(() => {
    if (!dateStr || !timeStr) return;

    const update = () => setTimeLeft(getTimeUntil(dateStr, timeStr));
    update();

    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [dateStr, timeStr]);

  return timeLeft;
}
