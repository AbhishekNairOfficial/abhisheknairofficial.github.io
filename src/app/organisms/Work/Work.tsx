'use client';

import { useCallback, useMemo, useState, type MouseEvent } from 'react';
import { PageSection } from '@/app/molecules/PageSection';
import {
  PROJECTS,
  PROJECT_DOMAIN,
  PROJECT_DOMAIN_BY_TITLE,
  SECTION_INDEX_WORK,
  SELECTED_WORK_TITLE,
  WORK_FILTER_AI_DATA,
  WORK_FILTER_ALL,
  WORK_FILTER_CLOUD_SUPPLY,
  WORK_FILTER_DEVICE_FRONTEND,
  WORK_FILTER_GROUP_LABEL,
  type Project,
  type ProjectDomain,
} from '@/config/constants';

type FilterKey = 'all' | ProjectDomain;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: WORK_FILTER_ALL },
  { key: PROJECT_DOMAIN.AI_DATA, label: WORK_FILTER_AI_DATA },
  { key: PROJECT_DOMAIN.PLATFORM, label: WORK_FILTER_CLOUD_SUPPLY },
  { key: PROJECT_DOMAIN.DEVICE_FRONTEND, label: WORK_FILTER_DEVICE_FRONTEND },
];

function domainFor(project: Project): ProjectDomain {
  return PROJECT_DOMAIN_BY_TITLE[project.title] ?? PROJECT_DOMAIN.AI_DATA;
}

function filterButtonClass(isActive: boolean): string {
  const base =
    'border px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em]';
  return isActive
    ? `${base} border-accent bg-accent text-accent-ink`
    : `${base} border-rule bg-transparent text-foreground`;
}

function WorkCard({ project }: { project: Project }) {
  return (
    <article className="flex min-h-0 flex-1 flex-col border border-rule bg-transparent p-6">
      <div className="flex min-h-12 shrink-0 items-start justify-between gap-3 border-b border-rule pb-3">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-accent">
          {project.client}
        </span>
        <span className="text-right font-mono text-[11px] text-ink-muted">
          {project.role}
        </span>
      </div>
      <h3 className="mt-3.5 shrink-0 font-archivo text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-foreground">
        {project.title}
      </h3>
      <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-foreground">
        {project.summary}
      </p>
      <p className="mt-auto shrink-0 border-t border-rule-subtle pt-3 font-mono text-[11.5px] leading-normal text-ink-muted">
        {project.outcomes.join(' · ')}
      </p>
    </article>
  );
}

const Work = () => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const counts = useMemo(() => {
    return {
      all: PROJECTS.length,
      [PROJECT_DOMAIN.AI_DATA]: PROJECTS.filter((project) => {
        return domainFor(project) === PROJECT_DOMAIN.AI_DATA;
      }).length,
      [PROJECT_DOMAIN.PLATFORM]: PROJECTS.filter((project) => {
        return domainFor(project) === PROJECT_DOMAIN.PLATFORM;
      }).length,
      [PROJECT_DOMAIN.DEVICE_FRONTEND]: PROJECTS.filter((project) => {
        return domainFor(project) === PROJECT_DOMAIN.DEVICE_FRONTEND;
      }).length,
    };
  }, []);

  const handleFilter = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = event.currentTarget.dataset.filter;
    if (next === 'all' || next === PROJECT_DOMAIN.AI_DATA
      || next === PROJECT_DOMAIN.PLATFORM
      || next === PROJECT_DOMAIN.DEVICE_FRONTEND) {
      setFilter(next);
    }
  }, []);

  return (
    <PageSection
      id="work"
      index={SECTION_INDEX_WORK}
      note={`${PROJECTS.length} Enterprise Programs`}
      title={SELECTED_WORK_TITLE}
    >
      <div
        aria-label={WORK_FILTER_GROUP_LABEL}
        className="mb-6 flex flex-wrap gap-2"
        role="group"
      >
        {FILTERS.map((item) => (
          <button
            aria-pressed={filter === item.key}
            className={filterButtonClass(filter === item.key)}
            data-filter={item.key}
            key={item.key}
            onClick={handleFilter}
            type="button"
          >
            {item.label}
            {' '}
            (
            {counts[item.key]}
            )
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 items-stretch gap-5 desktop:grid-cols-2">
        {PROJECTS.map((project) => {
          const domain = domainFor(project);
          const isVisible = filter === 'all' || domain === filter;
          return (
            <div
              className={isVisible ? 'flex min-h-0 flex-col' : 'hidden'}
              key={project.title}
            >
              <WorkCard project={project} />
            </div>
          );
        })}
      </div>
    </PageSection>
  );
};

export default Work;
