import { useState, useEffect } from 'react';

/**
 * Dynamically calculates days, hours, minutes, seconds until targetDateISO.
 * Handles past dates gracefully by returning isPassed: true and zeroes.
 */
export function useCountdown(targetDateISO) {
  const calculateTimeLeft = () => {
    const targetTime = new Date(targetDateISO).getTime();
    const now = Date.now();
    const difference = targetTime - now;

    if (Number.isNaN(targetTime) || difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isPassed: true,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPassed: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateISO]);

  return timeLeft;
}
