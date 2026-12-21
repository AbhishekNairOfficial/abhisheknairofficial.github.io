import { PageSection } from '@/app/molecules/PageSection';
import {
  SECTION_INDEX_SKILLS,
  SKILL_CATEGORIES,
  SKILLS_TITLE,
} from '@/config/constants';

const skillChipClassName =
  'inline-block border border-grid bg-surface-elevated px-2.5 py-1.5 font-mono text-xs text-foreground';

export function Skills() {
  return (
    <PageSection
      id="skills"
      index={SECTION_INDEX_SKILLS}
      note={`${SKILL_CATEGORIES.length} Technical Domains`}
      title={SKILLS_TITLE}
    >
      <div className="grid grid-cols-1 gap-5 desktop:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          return (
            <div
              className="border border-rule bg-surface p-6"
              key={category.title}
            >
              <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-accent">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  return (
                    <li
                      className={skillChipClassName}
                      key={skill}
                    >
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </PageSection>
  );
}

export default Skills;
