import { SocialLinks } from '@/components/SocialLinks';
import {
  COPYRIGHT_YEAR,
  NAME,
  RESUME_BUTTON_LABEL,
  RESUME_URL,
} from '@/config/constants';

const resumeClassName =
  'inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em] text-foreground transition-colors hover:text-accent';

const Footer = () => {
  return (
    <footer className="site-container py-7 pb-10 font-mono text-xs text-ink-muted">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>
          &copy;
          {' '}
          {COPYRIGHT_YEAR}
          {' '}
          {NAME}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <SocialLinks
            className="flex items-center gap-5"
            variant="footer"
          />
          <a
            className={resumeClassName}
            href={RESUME_URL}
          >
            {RESUME_BUTTON_LABEL}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
