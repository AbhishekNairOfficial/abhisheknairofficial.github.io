import { CopyEmailButton } from '@/components/CopyEmailButton';
import {
  CONTACT_EMAIL,
  CONTACT_TEXT,
  CONTACT_TITLE,
} from '@/config/constants';

const LetsTalk = () => {
  return (
    <section
      className="section-block border-b-0"
      id="contact"
    >
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-6 border-2 border-rule bg-transparent p-[clamp(24px,4vw,44px)]">
          <div>
            <h2 className="mb-2 font-archivo text-[clamp(26px,3vw,38px)] font-black uppercase tracking-[-0.02em] text-foreground">
              {CONTACT_TITLE}
            </h2>
            <p className="m-0 text-ink-muted">
              {CONTACT_TEXT}
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3">
            <a
              className="btn btn-primary"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsTalk;
