'use client';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function useRelativeTimeLive(dateString: string, updateInterval = 60_000) {
  const [relative, setRelative] = useState(() => dayjs(dateString).fromNow());

  useEffect(() => {
    const date = dayjs(dateString);

    // update immediately
    setRelative(date.fromNow());

    // calculate delay until next full minute to align like Twitter/GitHub
    const now = dayjs();
    const secondsToNextMinute = 60 - now.second();
    const timeout = setTimeout(() => {
      // first tick at next minute
      setRelative(date.fromNow());

      // then update every minute
      const interval = setInterval(() => {
        setRelative(date.fromNow());
      }, updateInterval);

      // cleanup interval
      return () => clearInterval(interval);
    }, secondsToNextMinute * 1000);

    return () => clearTimeout(timeout);
  }, [dateString, updateInterval]);

  return relative;
}
