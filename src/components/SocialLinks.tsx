import { SOCIAL_LINKS, socialProfileLinkAriaLabel } from '@/config/constants';

type SocialLinksVariant = 'header' | 'footer';

interface SocialLinksProps {
  variant: SocialLinksVariant;
  className?: string;
}

export function SocialLinks({ className = '' }: SocialLinksProps) {
  const linkClassName =
    'inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em] text-foreground transition-colors hover:text-accent';

  return (
    <div className={className}>
      {SOCIAL_LINKS.map((link) => (
        <a
          aria-label={socialProfileLinkAriaLabel(link.label)}
          className={linkClassName}
          href={link.url}
          key={link.label}
          rel="noopener noreferrer"
          target="_blank"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
