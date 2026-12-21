import { Fragment } from 'react';
import {
  GET_IN_TOUCH_LABEL,
  HERO_INDEX_LABEL,
  HERO_INTRO,
  HERO_META_BASE_LABEL,
  HERO_META_ORG_LABEL,
  HERO_META_ROLE_LABEL,
  HERO_ORG,
  HERO_SUBLINE_SEGMENTS,
  JOB_TITLE,
  LOCATION,
  NAME,
  RESUME_BUTTON_LABEL,
  RESUME_URL,
} from '@/config/constants';

function splitName(fullName: string): { given: string; family: string } {
  const [given, ...familyParts] = fullName.split(' ');
  return {
    given,
    family: familyParts.join(' '),
  };
}

export function Hero() {
  const { given, family } = splitName(NAME);

  return (
    <section
      className="hero"
      id="about"
    >
      <div className="site-container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-muted">
          <span>
            {LOCATION}
            <span className="slash">
              {'//'}
            </span>
            {HERO_ORG}
          </span>
          <span>
            {HERO_INDEX_LABEL}
          </span>
        </div>

        <h1 className="hero-wordmark">
          <span className="hero-band hero-band-primary">
            {given}
          </span>
          <span className="hero-band hero-band-accent">
            {family}
          </span>
        </h1>

        <p className="hero-kicker-strip">
          {HERO_SUBLINE_SEGMENTS.map((segment, index) => (
            <Fragment key={segment}>
              {index > 0 ? (
                <span className="slash">
                  {'//'}
                </span>
              ) : null}
              <span>
                {segment}
              </span>
            </Fragment>
          ))}
        </p>

        <div className="hero-body-grid mt-[clamp(28px,3.5vw,48px)] items-start">
          <p className="hero-bio surface-vellum col-span-12 border border-rule px-6 py-5 text-[clamp(16px,1.25vw,18px)] leading-[1.7] text-foreground desktop:col-span-7">
            {HERO_INTRO}
          </p>

          <div className="hero-actions-panel surface-vellum col-span-12 flex flex-col gap-4 border border-rule px-6 py-5 desktop:col-span-5">
            <div className="flex justify-between gap-3 border-b border-rule-subtle pb-3 font-mono text-xs">
              <span className="uppercase text-ink-muted">
                {HERO_META_ROLE_LABEL}
              </span>
              <span className="text-right font-bold text-foreground">
                {JOB_TITLE}
              </span>
            </div>
            <div className="flex justify-between gap-3 border-b border-rule-subtle pb-3 font-mono text-xs">
              <span className="uppercase text-ink-muted">
                {HERO_META_ORG_LABEL}
              </span>
              <span className="text-right font-bold text-foreground">
                {HERO_ORG}
              </span>
            </div>
            <div className="flex justify-between gap-3 border-b border-rule-subtle pb-3 font-mono text-xs">
              <span className="uppercase text-ink-muted">
                {HERO_META_BASE_LABEL}
              </span>
              <span className="text-right font-bold text-foreground">
                {LOCATION}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap gap-3">
              <a
                className="btn btn-primary"
                href="#contact"
              >
                {GET_IN_TOUCH_LABEL}
              </a>
              <a
                className="btn btn-secondary"
                href={RESUME_URL}
              >
                {RESUME_BUTTON_LABEL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
