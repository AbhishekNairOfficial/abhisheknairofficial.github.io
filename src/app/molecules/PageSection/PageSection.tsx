import type { ReactNode } from 'react';

interface PageSectionProps {
  children: ReactNode;
  id: string;
  title: string;
  index?: string;
  note?: string;
}

export function PageSection(props: PageSectionProps) {
  const { children, id, index, note, title } = props;

  return (
    <section
      className="section-block"
      id={id}
    >
      <div className="site-container">
        <div className="section-header">
          {index ? (
            <span className="section-index">
              {index}
            </span>
          ) : null}
          <h2 className="section-title">
            {title}
          </h2>
          {note ? (
            <p className="section-note">
              {note}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
