import type { RefObject } from 'react';
import { MOBILE_MENU_CLOSE_LABEL, MOBILE_MENU_OPEN_LABEL } from '@/config/constants';

const MOBILE_MENU_DIALOG_ID = 'mobile-site-menu';

interface NavigationMobileToolbarProps {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  mobileOpen: boolean;
  onToggleMenu: () => void;
}

export function NavigationMobileToolbar({
  menuButtonRef,
  mobileOpen,
  onToggleMenu,
}: NavigationMobileToolbarProps) {
  return (
    <button
      aria-controls={MOBILE_MENU_DIALOG_ID}
      aria-expanded={mobileOpen}
      aria-label={mobileOpen ? MOBILE_MENU_CLOSE_LABEL : MOBILE_MENU_OPEN_LABEL}
      className="inline-flex h-11 items-center border border-rule bg-surface px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-foreground tablet:hidden"
      onClick={onToggleMenu}
      ref={menuButtonRef}
      type="button"
    >
      {mobileOpen ? MOBILE_MENU_CLOSE_LABEL : 'Menu'}
    </button>
  );
}

export { MOBILE_MENU_DIALOG_ID };
