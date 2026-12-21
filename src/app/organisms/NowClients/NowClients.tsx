import { NowPlaying } from '@/components/NowPlaying';
import { PageSection } from '@/app/molecules/PageSection';
import {
  CLIENTS_DATA,
  CLIENTS_TITLE,
  COPYRIGHT_YEAR,
  LOCATION,
  NOW_CLIENTS_TITLE,
  NOW_FOCUS,
  NOW_TITLE,
  SECTION_INDEX_NOW,
} from '@/config/constants';

export function NowClients() {
  return (
    <PageSection
      id="now"
      index={SECTION_INDEX_NOW}
      note={`${LOCATION} // ${COPYRIGHT_YEAR}`}
      title={NOW_CLIENTS_TITLE}
    >
      <div className="two-col-band">
        <div className="now-card col-span-12 flex flex-col justify-between gap-5 border border-rule bg-transparent p-6 desktop:col-span-5">
          <div>
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-accent">
              {NOW_TITLE}
            </h3>
            <p className="m-0 text-[15.5px] leading-[1.65] text-foreground">
              {NOW_FOCUS}
            </p>
          </div>
          <NowPlaying />
        </div>

        <div
          className="clients-panel col-span-12 border border-rule bg-transparent p-6 desktop:col-span-7"
          id="clients"
        >
          <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-accent">
            {CLIENTS_TITLE}
          </h3>
          {CLIENTS_DATA.map((client) => {
            return (
              <div
                className="flex flex-col justify-between gap-1 border-b border-rule-subtle py-3.5 last:border-b-0 max-[720px]:items-start tablet:flex-row tablet:items-baseline tablet:gap-4"
                key={client.name}
              >
                <span className="font-archivo text-xl font-extrabold text-foreground">
                  {client.name}
                </span>
                <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-muted tablet:text-right">
                  {client.context}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </PageSection>
  );
}

export default NowClients;
