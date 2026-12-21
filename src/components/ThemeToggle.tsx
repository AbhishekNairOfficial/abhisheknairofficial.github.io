'use client';

import { useTheme } from 'next-themes';
import {
  THEME_ARIA_DARK,
  THEME_ARIA_LIGHT,
  THEME_LABEL_DARK,
  THEME_LABEL_LIGHT,
  THEME_TOGGLE_VISIBLE_LABEL,
} from '@/config/constants';
import { useCallback, useEffect, useState, type RefObject } from 'react';

interface ThemeToggleProps {
  buttonRef?: RefObject<HTMLButtonElement | null>;
}

export function ThemeToggle({ buttonRef }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- next-themes client mount gate
    setMounted(true);
  }, []);

  const handleToggle = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  if (!mounted) {
    return (
      <span
        aria-hidden
        className="inline-flex h-11 min-w-[5.75rem] shrink-0 border border-rule px-3"
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      aria-label={isDark ? THEME_ARIA_LIGHT : THEME_ARIA_DARK}
      aria-pressed={isDark}
      className="inline-flex h-11 items-center gap-2 border border-rule bg-surface px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-ink hover:text-surface"
      onClick={handleToggle}
      ref={buttonRef}
      type="button"
    >
      <span aria-hidden>
        {isDark ? '●' : '○'}
      </span>
      <span>
        {THEME_TOGGLE_VISIBLE_LABEL}
      </span>
      <span className="sr-only">
        {isDark ? THEME_LABEL_DARK : THEME_LABEL_LIGHT}
      </span>
    </button>
  );
}
