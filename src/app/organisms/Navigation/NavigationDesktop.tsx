import { NAV_LINKS, RESUME_BUTTON_LABEL, RESUME_URL } from '@/config/constants';

const linkClassName =
  'inline-flex min-h-11 items-center border-b-2 border-transparent py-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:text-accent';

export function NavigationDesktop() {
  return (
    <div className="hidden items-center gap-5 tablet:flex">
      {NAV_LINKS.map((link) => (
        <a
          className={linkClassName}
          href={link.href}
          key={link.href}
        >
          {link.label}
        </a>
      ))}
      <a
        className={linkClassName}
        href={RESUME_URL}
      >
        {RESUME_BUTTON_LABEL}
      </a>
    </div>
  );
}
