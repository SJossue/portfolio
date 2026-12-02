import Link from 'next/link';
import type { ReactNode } from 'react';

import IntroOverlay from '@/components/features/overview/IntroOverlay';
import OverviewHero from '@/components/features/overview/OverviewHero';
import Reveal from '@/components/features/overview/Reveal';
import ShrinkBody from '@/components/features/overview/ShrinkBody';
import { aboutData } from '@/content/about';

const LINK_CLASS =
  'transition-cinematic rounded italic underline underline-offset-4 hover:text-accent';

interface Anchor {
  phrase: string;
  href: string;
}

/** Wrap each phrase's first occurrence in a link; internal hrefs use next/link, others open in a new tab. */
function linkify(text: string, anchors: Anchor[]): ReactNode {
  const hits = anchors
    .map((a) => ({ ...a, at: text.indexOf(a.phrase) }))
    .filter((a) => a.at >= 0)
    .sort((a, b) => a.at - b.at);
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.at < cursor) continue;
    nodes.push(text.slice(cursor, hit.at));
    const label = text.slice(hit.at, hit.at + hit.phrase.length);
    nodes.push(
      hit.href.startsWith('/') ? (
        <Link key={hit.phrase} href={hit.href} className={LINK_CLASS}>
          {label}
        </Link>
      ) : (
        <a
          key={hit.phrase}
          href={hit.href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
        >
          {label}
        </a>
      ),
    );
    cursor = hit.at + hit.phrase.length;
  }
  nodes.push(text.slice(cursor));
  return nodes;
}

const ORG_LINKS: Anchor[] = [
  { phrase: 'Mechanical Engineering', href: '/research' },
  { phrase: 'CDS', href: 'https://www.njit.edu/careerservices' },
  { phrase: 'SHPE NJIT', href: 'https://shpenjit.org' },
  { phrase: 'Resident Assistant', href: 'https://www.njit.edu/reslife' },
  { phrase: '@xjossues', href: 'https://www.instagram.com/xjossues/' },
  { phrase: 'NJIT', href: 'https://www.njit.edu' },
];

const CREATE_ITEMS = [
  'Conversations with researchers and founders who are pushing the frontier forward.',
  'Series films on my Instagram @xjossues.',
  'Strong relationships with mentors and coaches.',
  'Attending investor summits and startup events in NYC.',
];

function NumberedList({
  labelledBy,
  items,
}: {
  labelledBy: string;
  items: { key: string; content: ReactNode }[];
}) {
  return (
    <ol aria-labelledby={labelledBy} className="mt-5 space-y-3.5">
      {items.map(({ key, content }, i) => (
        <Reveal as="li" key={key} index={i} className="flex gap-3">
          <span aria-hidden="true" className="w-6 shrink-0 pt-0.5 font-mono text-xs text-muted">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="text-ink/75 text-[0.95rem] leading-relaxed">{content}</span>
        </Reveal>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <IntroOverlay text={aboutData.name.toLowerCase()} />
      <main id="main-content">
        <OverviewHero name={aboutData.name} role={aboutData.roleTitle} />

        <ShrinkBody>
          <div
            id="intro"
            className="mx-auto max-w-[110rem] scroll-mt-8 px-[5vw] pb-10 pt-16 sm:pt-20"
          >
            <div className="space-y-5 text-left text-base leading-relaxed text-ink">
              <p>Hi! I&apos;m Jossue and I like velocity.</p>
              <p>Fast compute. Fast vehicles. Fast machinery.</p>
              <p>
                My passion lies within using my experiences to empower others to dream big and reach
                for their goals.
              </p>
              <p>
                I spend my free time driving my stanced car, trying new food, and reading
                &ldquo;Think and Grow Rich&rdquo; by Lionel Sosa.
              </p>
            </div>

            <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-[5vw]">
              <section aria-labelledby="up-to-heading">
                <h2 id="up-to-heading" className="text-base font-semibold text-ink">
                  What I&apos;m up to:
                </h2>
                <NumberedList
                  labelledBy="up-to-heading"
                  items={aboutData.currently.map((item) => ({
                    key: item,
                    content: linkify(item, ORG_LINKS),
                  }))}
                />
              </section>

              <section aria-labelledby="create-heading">
                <h2 id="create-heading" className="text-base font-semibold text-ink">
                  What I like to create:
                </h2>
                <NumberedList
                  labelledBy="create-heading"
                  items={CREATE_ITEMS.map((item) => ({
                    key: item,
                    content: linkify(item, ORG_LINKS),
                  }))}
                />
              </section>
            </div>
          </div>
        </ShrinkBody>
      </main>
    </>
  );
}
