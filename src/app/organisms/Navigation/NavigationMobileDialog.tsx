import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MOBILE_SITE_MENU_DIALOG_LABEL,
  NAV_LINKS,
  RESUME_BUTTON_LABEL,
  RESUME_URL,
} from '@/config/constants';
import { MOBILE_MENU_DIALOG_ID } from './NavigationMobileToolbar';

const MOBILE_LINK_INITIAL_Y = 20;

const mobileLinkClassName =
  'inline-flex min-h-11 w-full items-center border-b border-rule-subtle font-mono text-sm font-bold uppercase tracking-[0.08em] text-foreground';

const mobileResumeClassName =
  'inline-flex min-h-11 w-full items-center border-b border-rule-subtle font-mono text-sm font-bold uppercase tracking-[0.08em] text-ink-muted';

interface NavigationMobileDialogProps {
  dialogRef: RefObject<HTMLDivElement | null>;
  mobileOpen: boolean;
  mobileLinkTransition: { duration: number };
  mobileStagger: number;
  reduceMotion: boolean | null;
  onClose: () => void;
}

export function NavigationMobileDialog({
  dialogRef,
  mobileOpen,
  mobileLinkTransition,
  mobileStagger,
  reduceMotion,
  onClose,
}: NavigationMobileDialogProps) {
  return (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          animate={{ opacity: 1 }}
          aria-label={MOBILE_SITE_MENU_DIALOG_LABEL}
          aria-modal="true"
          className="fixed inset-0 top-16 z-30 flex flex-col gap-1 bg-surface px-[clamp(16px,3vw,40px)] pb-10 pt-6 tablet:hidden"
          exit={{ opacity: 0 }}
          id={MOBILE_MENU_DIALOG_ID}
          initial={{ opacity: 0 }}
          ref={dialogRef}
          role="dialog"
          transition={mobileLinkTransition}
        >
          {NAV_LINKS.map((link, i) => (
            <motion.a
              animate={{ opacity: 1, y: 0 }}
              className={mobileLinkClassName}
              href={link.href}
              initial={
                reduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: MOBILE_LINK_INITIAL_Y }
              }
              key={link.href}
              onClick={onClose}
              transition={{ delay: i * mobileStagger, ...mobileLinkTransition }}
            >
              {link.label}
            </motion.a>
          ))}
          <a
            className={mobileResumeClassName}
            href={RESUME_URL}
            onClick={onClose}
          >
            {RESUME_BUTTON_LABEL}
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
