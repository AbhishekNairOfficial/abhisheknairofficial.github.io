'use client';

import { useCallback, useState } from 'react';
import {
  CONTACT_EMAIL,
  COPY_EMAIL_FAILED,
  COPY_EMAIL_LABEL,
  copiedEmailMessage,
} from '@/config/constants';
import { COPY_FEEDBACK_MS } from '@/lib/design';

export function CopyEmailButton() {
  const [message, setMessage] = useState('');

  const handleCopy = useCallback(() => {
    const done = (text: string) => {
      setMessage(text);
      window.setTimeout(() => {
        setMessage('');
      }, COPY_FEEDBACK_MS);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL)
        .then(() => {
          done(copiedEmailMessage(CONTACT_EMAIL));
        })
        .catch(() => {
          done(COPY_EMAIL_FAILED);
        });
      return;
    }

    done(COPY_EMAIL_FAILED);
  }, []);

  return (
    <div>
      <button
        className="btn btn-secondary"
        onClick={handleCopy}
        type="button"
      >
        {COPY_EMAIL_LABEL}
      </button>
      <div
        aria-live="polite"
        className="copy-feedback min-h-[18px] font-mono text-xs text-accent"
        role="status"
      >
        {message}
      </div>
    </div>
  );
}
