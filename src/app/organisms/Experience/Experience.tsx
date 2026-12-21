import { PageSection } from '@/app/molecules/PageSection';
import {
  EXPERIENCE_SECTION_NOTE,
  EXPERIENCE_TITLE,
  SECTION_INDEX_EXPERIENCE,
  TIMELINE_DATA,
} from '@/config/constants';
import { parseExperienceHighlight } from '@/lib/experience';

function HighlightItem({ text }: { text: string }) {
  const parsed = parseExperienceHighlight(text);

  if (parsed.label) {
    return (
      <li className="border-t border-rule-subtle py-3 first:border-t-0 first:pt-0">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-accent">
          {parsed.label}
        </p>
        <p className="mt-1.5 text-[14.5px] leading-[1.65] text-ink-muted">
          {parsed.detail}
        </p>
      </li>
    );
  }

  return (
    <li className="border-t border-rule-subtle py-3 text-[14.5px] leading-[1.65] text-ink-muted first:border-t-0 first:pt-0">
      {parsed.detail}
    </li>
  );
}

const Experience = () => {
  return (
    <PageSection
      id="experience"
      index={SECTION_INDEX_EXPERIENCE}
      note={EXPERIENCE_SECTION_NOTE}
      title={EXPERIENCE_TITLE}
    >
      <div className="flex flex-col border-t border-rule">
        {TIMELINE_DATA.map((item) => {
          return (
            <article
              className="exp-row border-b border-rule-subtle bg-transparent py-7"
              key={item.id}
            >
              <div className="exp-date col-span-12 pt-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-muted desktop:col-span-3">
                {item.period}
                <span className="mt-1.5 block text-[13px] text-accent">
                  {item.company}
                </span>
              </div>
              <div className="exp-content surface-vellum col-span-12 desktop:col-span-9">
                <h3 className="mb-2.5 font-archivo text-[clamp(20px,2.2vw,28px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-foreground">
                  {item.role}
                </h3>
                <p className="mb-4 text-base font-medium text-foreground">
                  {item.description}
                </p>
                <ul>
                  {item.highlights.map((highlight) => {
                    return (
                      <HighlightItem
                        key={highlight}
                        text={highlight}
                      />
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </PageSection>
  );
};

export default Experience;
