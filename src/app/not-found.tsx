import Link from 'next/link';
import {
  NOT_FOUND_BACK_HOME,
  NOT_FOUND_CODE,
  NOT_FOUND_DESCRIPTION,
  NOT_FOUND_TITLE,
} from '@/config/constants';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
        {NOT_FOUND_CODE}
      </p>
      <h1 className="mb-4 text-center font-archivo text-3xl font-extrabold uppercase sm:text-4xl">
        {NOT_FOUND_TITLE}
      </h1>
      <p className="mb-8 max-w-md text-center text-ink-muted">
        {NOT_FOUND_DESCRIPTION}
      </p>
      <Link
        className="border-b-2 border-accent font-mono text-xs uppercase tracking-widest text-accent transition-colors hover:border-foreground hover:text-foreground"
        href="/"
      >
        {NOT_FOUND_BACK_HOME}
      </Link>
    </div>
  );
}
