import type { KeyboardEventHandler, MouseEventHandler } from 'react';
import {
  SYSTEMS_LAYER_BROWSER,
  SYSTEMS_LAYER_CLOUD,
  SYSTEMS_LAYER_DEVICE,
  SYSTEMS_LAYER_NETWORK,
  SYSTEMS_SCHEMATIC_ARIA,
} from '@/config/constants';

export type SystemKey = 'browser' | 'data' | 'device' | 'cloud';

interface SystemsDiagramProps {
  activeKey: SystemKey;
  onActivate: MouseEventHandler<SVGGElement>;
  onActivateKeyDown: KeyboardEventHandler<SVGGElement>;
}

const NODE_LABELS: Record<SystemKey, string> = {
  browser: SYSTEMS_LAYER_BROWSER,
  data: SYSTEMS_LAYER_NETWORK,
  device: SYSTEMS_LAYER_DEVICE,
  cloud: SYSTEMS_LAYER_CLOUD,
};

function nodeClass(activeKey: SystemKey, key: SystemKey): string {
  return activeKey === key ? 'svg-node active' : 'svg-node';
}

function edgeClass(isActive: boolean): string {
  return isActive ? 'svg-edge active' : 'svg-edge';
}

export function SystemsDiagram(props: SystemsDiagramProps) {
  const { activeKey, onActivate, onActivateKeyDown } = props;
  const browserDataActive = activeKey === 'browser' || activeKey === 'data';
  const dataDeviceActive = activeKey === 'data' || activeKey === 'device';
  const dataCloudActive = activeKey === 'data' || activeKey === 'cloud';

  return (
    <svg
      aria-label={SYSTEMS_SCHEMATIC_ARIA}
      className="schematic-svg h-auto w-full"
      role="group"
      viewBox="0 0 420 300"
    >
      <line
        className={edgeClass(browserDataActive)}
        x1="210"
        x2="210"
        y1="68"
        y2="122"
      />
      <path
        className={edgeClass(dataDeviceActive)}
        d="M 160 168 L 110 168 L 110 222"
      />
      <path
        className={edgeClass(dataCloudActive)}
        d="M 260 168 L 310 168 L 310 222"
      />

      <g
        aria-label={`Inspect ${NODE_LABELS.browser} system`}
        aria-pressed={activeKey === 'browser'}
        className={nodeClass(activeKey, 'browser')}
        data-system="browser"
        onClick={onActivate}
        onKeyDown={onActivateKeyDown}
        role="button"
        tabIndex={0}
      >
        <rect
          height="48"
          width="160"
          x="130"
          y="20"
        />
        <text
          textAnchor="middle"
          x="210"
          y="49"
        >
          {NODE_LABELS.browser}
        </text>
      </g>

      <g
        aria-label={`Inspect ${NODE_LABELS.data} system`}
        aria-pressed={activeKey === 'data'}
        className={nodeClass(activeKey, 'data')}
        data-system="data"
        onClick={onActivate}
        onKeyDown={onActivateKeyDown}
        role="button"
        tabIndex={0}
      >
        <rect
          height="48"
          width="160"
          x="130"
          y="122"
        />
        <text
          textAnchor="middle"
          x="210"
          y="151"
        >
          {NODE_LABELS.data}
        </text>
      </g>

      <g
        aria-label={`Inspect ${NODE_LABELS.device} system`}
        aria-pressed={activeKey === 'device'}
        className={nodeClass(activeKey, 'device')}
        data-system="device"
        onClick={onActivate}
        onKeyDown={onActivateKeyDown}
        role="button"
        tabIndex={0}
      >
        <rect
          height="48"
          width="160"
          x="30"
          y="222"
        />
        <text
          textAnchor="middle"
          x="110"
          y="251"
        >
          {NODE_LABELS.device}
        </text>
      </g>

      <g
        aria-label={`Inspect ${NODE_LABELS.cloud} system`}
        aria-pressed={activeKey === 'cloud'}
        className={nodeClass(activeKey, 'cloud')}
        data-system="cloud"
        onClick={onActivate}
        onKeyDown={onActivateKeyDown}
        role="button"
        tabIndex={0}
      >
        <rect
          height="48"
          width="160"
          x="230"
          y="222"
        />
        <text
          textAnchor="middle"
          x="310"
          y="251"
        >
          {NODE_LABELS.cloud}
        </text>
      </g>
    </svg>
  );
}
