'use client';

import { useCallback, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { PageSection } from '@/app/molecules/PageSection';
import {
  SystemsDiagram,
  type SystemKey,
} from '@/app/molecules/SystemsDiagram/SystemsDiagram';
import {
  SECTION_INDEX_SYSTEMS,
  SYSTEMS_ACTIVE_LAYER_PREFIX,
  SYSTEMS_DIAGRAM_DESCRIPTION,
  SYSTEMS_DIAGRAM_TITLE,
  SYSTEMS_LAYER_BROWSER,
  SYSTEMS_LAYER_CAPTION_BROWSER,
  SYSTEMS_LAYER_CAPTION_CLOUD,
  SYSTEMS_LAYER_CAPTION_DEVICE,
  SYSTEMS_LAYER_CAPTION_NETWORK,
  SYSTEMS_LAYER_CLIENT_BROWSER,
  SYSTEMS_LAYER_CLIENT_CLOUD,
  SYSTEMS_LAYER_CLIENT_DEVICE,
  SYSTEMS_LAYER_CLIENT_NETWORK,
  SYSTEMS_LAYER_CLOUD,
  SYSTEMS_LAYER_DEVICE,
  SYSTEMS_LAYER_NETWORK,
  SYSTEMS_SELECT_CAPTION,
} from '@/config/constants';

const LAYERS = [
  {
    id: 'browser' as const,
    label: SYSTEMS_LAYER_BROWSER,
    tag: SYSTEMS_LAYER_CLIENT_BROWSER,
    caption: SYSTEMS_LAYER_CAPTION_BROWSER,
  },
  {
    id: 'data' as const,
    label: SYSTEMS_LAYER_NETWORK,
    tag: SYSTEMS_LAYER_CLIENT_NETWORK,
    caption: SYSTEMS_LAYER_CAPTION_NETWORK,
  },
  {
    id: 'device' as const,
    label: SYSTEMS_LAYER_DEVICE,
    tag: SYSTEMS_LAYER_CLIENT_DEVICE,
    caption: SYSTEMS_LAYER_CAPTION_DEVICE,
  },
  {
    id: 'cloud' as const,
    label: SYSTEMS_LAYER_CLOUD,
    tag: SYSTEMS_LAYER_CLIENT_CLOUD,
    caption: SYSTEMS_LAYER_CAPTION_CLOUD,
  },
] as const;

const SYSTEM_KEYS = new Set<string>(['browser', 'data', 'device', 'cloud']);

function isSystemKey(value: string | undefined): value is SystemKey {
  return Boolean(value && SYSTEM_KEYS.has(value));
}

function layerById(key: SystemKey) {
  return LAYERS.find((layer) => {
    return layer.id === key;
  }) ?? LAYERS[0];
}

function cardClassName(isActive: boolean): string {
  const base =
    'flex flex-col gap-2.5 border bg-transparent p-5 text-left transition-colors hover:border-rule hover:bg-[color-mix(in_srgb,var(--ink)_4%,transparent)]';
  return isActive
    ? `${base} border-2 border-accent`
    : `${base} border-grid`;
}

export function Systems() {
  const [activeKey, setActiveKey] = useState<SystemKey>('browser');
  const activeLayer = layerById(activeKey);

  const activateFromTarget = useCallback((value: string | undefined) => {
    if (isSystemKey(value)) {
      setActiveKey(value);
    }
  }, []);

  const handleActivate = useCallback((event: MouseEvent<HTMLElement | SVGGElement>) => {
    activateFromTarget(event.currentTarget.dataset.system);
  }, [activateFromTarget]);

  const handleActivateKeyDown = useCallback((event: KeyboardEvent<HTMLElement | SVGGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activateFromTarget(event.currentTarget.dataset.system);
    }
  }, [activateFromTarget]);

  return (
    <PageSection
      id="systems"
      index={SECTION_INDEX_SYSTEMS}
      note={SYSTEMS_DIAGRAM_DESCRIPTION}
      title={SYSTEMS_DIAGRAM_TITLE}
    >
      <div className="systems-grid items-stretch">
        <div className="schematic-box col-span-12 flex flex-col justify-between gap-4 border border-rule bg-transparent p-6 desktop:col-span-5">
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            {SYSTEMS_SELECT_CAPTION}
          </p>
          <SystemsDiagram
            activeKey={activeKey}
            onActivate={handleActivate}
            onActivateKeyDown={handleActivateKeyDown}
          />
          <p
            aria-live="polite"
            className="m-0 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
          >
            {SYSTEMS_ACTIVE_LAYER_PREFIX}
            {' '}
            {activeLayer.label}
            {' '}
            {'//'}
            {' '}
            {activeLayer.tag}
          </p>
        </div>

        <div className="systems-cards col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 desktop:col-span-7">
          {LAYERS.map((layer) => (
            <button
              aria-pressed={activeKey === layer.id}
              className={cardClassName(activeKey === layer.id)}
              data-system={layer.id}
              key={layer.id}
              onClick={handleActivate}
              type="button"
            >
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.08em]">
                <span>
                  {layer.label}
                </span>
                <span className="text-accent">
                  {layer.tag}
                </span>
              </div>
              <p className="m-0 text-sm leading-relaxed text-foreground">
                {layer.caption}
              </p>
            </button>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
