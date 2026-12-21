'use client';

import { useEffect, useState } from 'react';
import { SCROLL_PERCENT_MAX } from '@/lib/design';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const next = max > 0
        ? Math.min(SCROLL_PERCENT_MAX, Math.max(0, (window.scrollY / max) * SCROLL_PERCENT_MAX))
        : 0;
      setProgress(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="scroll-progress"
      style={{ width: `${progress}%` }}
    />
  );
}
