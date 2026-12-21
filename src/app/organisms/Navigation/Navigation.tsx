'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  NAME,
  NAVIGATION_LANDMARK_LABEL,
  brandBackToMainAriaLabel,
} from '@/config/constants';
import { STAGGER_MOBILE_LINK } from '@/lib/motion';
import { NavigationDesktop } from './NavigationDesktop';
import { NavigationMobileDialog } from './NavigationMobileDialog';
import { NavigationMobileToolbar } from './NavigationMobileToolbar';

const MENU_OVERLAY_DURATION = 0.2;

function isShownControl(el: HTMLElement | null): el is HTMLElement {
  if (!el) {
    return false;
  }
  return el.tagName === 'BUTTON' && !el.hasAttribute('aria-hidden');
}

function dialogFocusables(dialog: HTMLElement): HTMLElement[] {
  return Array.from(
    dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  ).filter((el) => {
    return !el.hasAttribute('aria-hidden');
  });
}

function menuTrapFocusables(
  dialog: HTMLElement,
  themeButton: HTMLElement | null,
  menuButton: HTMLElement | null,
): HTMLElement[] {
  const headerControls = [themeButton, menuButton].filter(isShownControl);
  return [...headerControls, ...dialogFocusables(dialog)];
}

function cycleMenuFocus(event: KeyboardEvent, list: HTMLElement[]): void {
  if (list.length === 0) {
    return;
  }
  const firstEl = list[0];
  const lastEl = list[list.length - 1];
  if (event.shiftKey) {
    if (document.activeElement === firstEl) {
      event.preventDefault();
      lastEl.focus();
    }
    return;
  }
  if (document.activeElement === lastEl) {
    event.preventDefault();
    firstEl.focus();
  }
}

export function Navigation() {
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const themeToggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const focusMenuButton = useCallback(() => {
    queueMicrotask(() => {
      menuButtonRef.current?.focus();
    });
  }, []);

  const handleCloseMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileOpen((prev) => {
      return !prev;
    });
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return undefined;
    }
    const dialog = dialogRef.current;
    if (!dialog) {
      return undefined;
    }

    const firstLink = dialog.querySelector<HTMLElement>('a[href]');
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        focusMenuButton();
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      cycleMenuFocus(
        event,
        menuTrapFocusables(dialog, themeToggleRef.current, menuButtonRef.current),
      );
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, focusMenuButton]);

  const mobileLinkTransition = reduceMotion
    ? { duration: 0 }
    : { duration: MENU_OVERLAY_DURATION };

  const mobileStagger = reduceMotion ? 0 : STAGGER_MOBILE_LINK;

  return (
    <>
      <div className="header-bar">
        <div className="site-container flex h-full items-center justify-between gap-4">
          <a
            aria-label={brandBackToMainAriaLabel(NAME)}
            className="inline-flex items-center gap-2 font-display text-[15px] font-normal uppercase tracking-[0.14em] text-foreground"
            href="#main"
          >
            <span
              aria-hidden
              className="brand-mark"
            />
            {NAME.split(' ')[0]}
          </a>

          <div className="flex items-center gap-3">
            <nav aria-label={NAVIGATION_LANDMARK_LABEL}>
              <NavigationDesktop />
            </nav>
            <ThemeToggle buttonRef={themeToggleRef} />
            <NavigationMobileToolbar
              menuButtonRef={menuButtonRef}
              mobileOpen={mobileOpen}
              onToggleMenu={handleToggleMobileMenu}
            />
          </div>
        </div>
      </div>

      <NavigationMobileDialog
        dialogRef={dialogRef}
        mobileLinkTransition={mobileLinkTransition}
        mobileOpen={mobileOpen}
        mobileStagger={mobileStagger}
        onClose={handleCloseMobileMenu}
        reduceMotion={reduceMotion}
      />
    </>
  );
}
