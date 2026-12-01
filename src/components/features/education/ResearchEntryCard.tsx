import Image from 'next/image';
import type { ReactNode } from 'react';

import type { ResearchEntry } from '@/content/research';

interface Props {
  entry: ResearchEntry;
  /** Rendered paper body (MDX is compiled by the server page). */
  children: ReactNode;
}

export default function ResearchEntryCard({ entry, children }: Props) {
  return (
    <article className="border-t border-line pt-8">
      <div className="grid gap-6 sm:grid-cols-[1fr_1.4fr] sm:gap-10">
        {entry.heroImage ? (
          <div className="bg-line/40 relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={entry.heroImage}
              alt={`Illustration for ${entry.title}`}
              fill
              sizes="(min-width: 640px) 35vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className={entry.heroImage ? '' : 'sm:col-span-2'}>
          <h3 className="text-xl font-bold tracking-tight text-ink">{entry.title}</h3>
          {entry.topics?.length ? (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Topics">
              {entry.topics.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
          {entry.pdfUrl ? (
            <a
              href={entry.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-accent underline underline-offset-2"
            >
              download the full paper (pdf)
            </a>
          ) : null}
        </div>
      </div>
      <details className="group mt-6">
        <summary className="cursor-pointer list-none text-sm font-medium text-accent underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">read the paper</span>
          <span className="hidden group-open:inline">hide the paper</span>
        </summary>
        <div className="mt-2 max-w-2xl">{children}</div>
      </details>
    </article>
  );
}
