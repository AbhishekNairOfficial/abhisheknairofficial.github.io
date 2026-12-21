'use client';

import {
  ERROR_PAGE_DESCRIPTION,
  ERROR_PAGE_TITLE,
  ERROR_PAGE_TRY_AGAIN,
} from '@/config/constants';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground">
      <h1 className="mb-2 font-archivo text-2xl font-extrabold uppercase">
        {ERROR_PAGE_TITLE}
      </h1>
      <p className="mb-6 max-w-md text-center text-ink-muted">
        {ERROR_PAGE_DESCRIPTION}
      </p>
      <button
        className="btn btn-primary"
        onClick={reset}
        type="button"
      >
        {ERROR_PAGE_TRY_AGAIN}
      </button>
    </div>
  );
}
