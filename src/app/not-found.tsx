import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-paper px-5 pt-24 text-center text-ink"
    >
      <p className="font-mono text-6xl font-bold tracking-wider text-accent">404</p>
      <h1 className="text-lg text-muted">This page does not exist.</h1>
      <Link
        href="/"
        className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        Back home
      </Link>
    </main>
  );
}
