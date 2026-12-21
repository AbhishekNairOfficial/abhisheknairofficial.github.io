'use client';

import { useEffect, useState } from 'react';
import {
  SPOTIFY_STATUS_BEFORE_TRACK,
  STATUS_LISTENING,
  STATUS_LOADING,
  STATUS_NOTHING,
  STATUS_RECENT,
  STATUS_UNAVAILABLE,
  spotifyTrackLinkAriaLabel,
} from '@/config/constants';

interface SpotifyPayload {
  isPlaying: boolean;
  isRecent?: boolean;
  name?: string | null;
  artist?: string | null;
  songUrl?: string | null;
}

type Phase = 'loading' | 'ready' | 'error';

const IDLE_PAYLOAD: SpotifyPayload = {
  isPlaying: false,
  isRecent: false,
  name: null,
  artist: null,
  songUrl: null,
};

function resolveStatus(data: SpotifyPayload): string {
  const hasTrack = Boolean(data.name);
  if (data.isPlaying && hasTrack) {
    return STATUS_LISTENING;
  }
  if (data.isRecent && hasTrack) {
    return STATUS_RECENT;
  }
  return STATUS_NOTHING;
}

function TrackLabel({ data }: { data: SpotifyPayload }) {
  const trackName = data.name;
  if (!trackName) {
    return (
      <span className="text-foreground">
        {STATUS_NOTHING}
      </span>
    );
  }

  const artistSuffix = data.artist ? ` — ${data.artist}` : '';
  const label = `${trackName}${artistSuffix}`;

  if (!data.songUrl) {
    return (
      <span className="text-foreground">
        {label}
      </span>
    );
  }

  return (
    <a
      aria-label={spotifyTrackLinkAriaLabel(trackName)}
      className="text-foreground underline-offset-4 hover:text-accent hover:underline"
      href={data.songUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}

function NowPlayingBody({
  data,
  phase,
}: {
  data: SpotifyPayload;
  phase: Phase;
}) {
  if (phase === 'loading') {
    return (
      <span>
        {STATUS_LOADING}
      </span>
    );
  }
  if (phase === 'error') {
    return (
      <span>
        {STATUS_UNAVAILABLE}
      </span>
    );
  }

  const statusText = resolveStatus(data);
  const showTrack = statusText !== STATUS_NOTHING;

  return (
    <span>
      {statusText}
      {showTrack ? SPOTIFY_STATUS_BEFORE_TRACK : ''}
      {showTrack ? (
        <TrackLabel data={data} />
      ) : null}
    </span>
  );
}

export function NowPlaying() {
  const [data, setData] = useState<SpotifyPayload>(IDLE_PAYLOAD);
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/spotify', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('spotify');
        }
        return response.json() as Promise<SpotifyPayload>;
      })
      .then((payload) => {
        setData(payload);
        setPhase('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setData(IDLE_PAYLOAD);
        setPhase('error');
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <p className="inline-flex min-h-11 max-w-full items-center gap-2.5 border border-grid px-3.5 py-2.5 font-mono text-xs text-ink-muted">
      <span
        aria-hidden
        className="inline-block h-2 w-2 shrink-0 bg-accent-mark"
      />
      <span className="min-w-0 line-clamp-2">
        <NowPlayingBody
          data={data}
          phase={phase}
        />
      </span>
    </p>
  );
}
