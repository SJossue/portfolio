'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import type {
  ResourceItem,
  ResourceItemType,
  ResourceStage,
  ResourceStageId,
} from '@/content/resources';

interface ResourcesBrowserProps {
  stages: ResourceStage[];
}

const PAGE_INTRO =
  'Career advice, programs, and opportunities worth knowing about — organized by where you are right now.';

const TYPE_LABELS: Record<ResourceItemType, string> = {
  program: 'Program',
  scholarship: 'Scholarship',
  fellowship: 'Fellowship',
  organization: 'Organization',
  tool: 'Tool',
  article: 'Article',
};

const eyebrow = 'font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted';
const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper';
const backButton = `inline-flex items-center gap-2 self-start text-sm font-medium text-muted transition-colors hover:text-ink ${focusRing}`;
const cardClass = `group block w-full rounded-2xl border border-line p-5 text-left transition-colors hover:border-accent ${focusRing}`;

function TypeBadge({ type }: { type: ResourceItemType }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
      {TYPE_LABELS[type]}
    </span>
  );
}

function TagChips({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ExternalLinkButton({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent ${focusRing}`}
    >
      Visit resource <span aria-hidden>&#8599;</span>
    </a>
  );
}

function ItemCardBody({ item }: { item: ResourceItem }) {
  return (
    <>
      <TypeBadge type={item.type} />
      <h3 className="mt-2 text-base font-bold text-ink">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
      {item.tags?.length ? (
        <div className="mt-3">
          <TagChips tags={item.tags} />
        </div>
      ) : null}
      <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent">
        Read more <span aria-hidden>&rarr;</span>
      </span>
    </>
  );
}

function StageCardBody({ stage }: { stage: ResourceStage }) {
  return (
    <>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
        {stage.subtitle}
      </p>
      <h3 className="mt-2 text-lg font-bold text-ink">{stage.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{stage.intro}</p>
      <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent">
        {stage.items.length} {stage.items.length === 1 ? 'resource' : 'resources'}{' '}
        <span aria-hidden>&rarr;</span>
      </span>
    </>
  );
}

/**
 * Resources on paper. Three client-only views — the stage list, a single stage,
 * and a single resource — driven by local state (all content is plain data, so
 * there is no server/client boundary to bridge).
 */
export default function ResourcesBrowser({ stages }: ResourcesBrowserProps) {
  const [selectedStageId, setSelectedStageId] = useState<ResourceStageId | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const stage = stages.find((s) => s.id === selectedStageId) ?? null;
  const item = stage?.items.find((i) => i.id === selectedItemId) ?? null;

  // Move focus to the content on every view change so keyboard/screen-reader
  // users aren't left on an unmounted button.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    contentRef.current?.focus({ preventScroll: true });
  }, [selectedStageId, selectedItemId]);

  const enterStage = (id: ResourceStageId) => {
    setSelectedStageId(id);
    setSelectedItemId(null);
  };
  const exitToList = () => {
    setSelectedStageId(null);
    setSelectedItemId(null);
  };

  let back: React.ReactNode;
  let body: React.ReactNode;

  if (item && stage) {
    back = (
      <button type="button" onClick={() => setSelectedItemId(null)} className={backButton}>
        <span aria-hidden>&larr;</span> {stage.name}
      </button>
    );
    body = (
      <>
        <p className={eyebrow}>{stage.name}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
        <div className="mt-3">
          <TypeBadge type={item.type} />
        </div>
        <p className="text-ink/80 mt-6 max-w-[65ch] text-base leading-relaxed">{item.note}</p>
        {item.tags?.length ? (
          <div className="mt-6">
            <TagChips tags={item.tags} />
          </div>
        ) : null}
        {item.url ? (
          <div className="mt-8">
            <ExternalLinkButton url={item.url} />
          </div>
        ) : null}
      </>
    );
  } else if (stage) {
    back = (
      <button type="button" onClick={exitToList} className={backButton}>
        <span aria-hidden>&larr;</span> Resources
      </button>
    );
    body = (
      <>
        <p className={eyebrow}>{stage.subtitle}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{stage.name}</h1>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted">{stage.intro}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stage.items.map((i) => (
            <button
              key={i.id}
              type="button"
              onClick={() => setSelectedItemId(i.id)}
              className={cardClass}
            >
              <ItemCardBody item={i} />
            </button>
          ))}
        </div>
      </>
    );
  } else {
    back = (
      <Link href="/" className={backButton}>
        <span aria-hidden>&larr;</span> Home
      </Link>
    );
    body = (
      <>
        <p className={eyebrow}>Explore</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Resources</h1>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted">{PAGE_INTRO}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stages.map((s) => (
            <button key={s.id} type="button" onClick={() => enterStage(s.id)} className={cardClass}>
              <StageCardBody stage={s} />
            </button>
          ))}
        </div>
      </>
    );
  }

  return (
    <main id="main-content" className="min-h-dvh bg-paper px-5 pb-24 pt-24 text-ink sm:pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex">{back}</div>
        <div ref={contentRef} tabIndex={-1} className="focus:outline-none">
          {body}
        </div>
      </div>
    </main>
  );
}
