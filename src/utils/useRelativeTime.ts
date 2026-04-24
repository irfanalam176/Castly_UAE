import { useState, useEffect } from 'react';
import { formatTime } from './formatTime';

export const useRelativeTime = (createdAt: string, intervalMs = 60000) => {
  const [label, setLabel] = useState(() => formatTime(createdAt));

  useEffect(() => {
    // Update immediately in case it changed since mount
    setLabel(formatTime(createdAt));

    const timer = setInterval(() => {
      setLabel(formatTime(createdAt));
    }, intervalMs); // re-evaluate every minute by default

    return () => clearInterval(timer);
  }, [createdAt, intervalMs]);

  return label;
};