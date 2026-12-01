'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { THEME_ARIA_DARK, THEME_ARIA_LIGHT } from '@/config/constants';
import { useCallback, useEffect, useState } from 'react';

export function ThemeToggle() {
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
        className="inline-flex h-11 w-11 shrink-0"
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      aria-label={isDark ? THEME_ARIA_LIGHT : THEME_ARIA_DARK}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
      onClick={handleToggle}
      type="button"
    >
      {isDark ? (
        <Sun
          aria-hidden
          className="h-4 w-4"
        />
      ) : (
        <Moon
          aria-hidden
          className="h-4 w-4"
        />
      )}
    </button>
  );
}
