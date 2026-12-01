import Link from 'next/link';

import IntroOverlay from '@/components/features/overview/IntroOverlay';
import OverviewHero from '@/components/features/overview/OverviewHero';
import Reveal from '@/components/features/overview/Reveal';
import ShrinkBody from '@/components/features/overview/ShrinkBody';
import { aboutData } from '@/content/about';

const LINK_CLASS =
  'transition-cinematic rounded italic underline underline-offset-4 hover:text-accent';

const CREATE_ITEMS = [
  {
    before: 'robots and mechanisms, like ',
    label: 'Tyler',
    href: '/projects/tyler',
  },
  {
    before: 'apps people actually use, like the ',
    label: 'SHPE NJIT app',
    href: '/projects/shpe-app',
  },
  {
    before: 'systems that keep me organized, like my ',
    label: 'command center',
    href: '/blog/building-my-own-command-center',
  },
] as const;

function NumberedList({
  labelledBy,
  items,
}: {
  labelledBy: string;
  items: { key: string; content: React.ReactNode }[];
}) {
  return (
    <ol aria-labelledby={labelledBy} className="mt-4 space-y-3">
      {items.map(({ key, content }, i) => (
        <Reveal as="li" key={key} index={i} className="flex gap-4">
          <span aria-hidden="true" className="w-6 shrink-0 font-mono text-sm text-accent">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>{content}</span>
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
          <div id="intro" className="mx-auto max-w-5xl scroll-mt-8 px-5 py-20 sm:px-8">
            <div className="space-y-3 text-left text-base leading-relaxed text-ink sm:text-lg">
              <p>hi! i&apos;m jossue.</p>
              <p>
                i study mechanical engineering with a minor in electrical at NJIT, and i like
                building things:{' '}
                <Link href="/projects/tyler" className={LINK_CLASS}>
                  robots
                </Link>
                ,{' '}
                <Link href="/projects/shpe-app" className={LINK_CLASS}>
                  apps
                </Link>{' '}
                and{' '}
                <Link href="/experience" className={LINK_CLASS}>
                  communities
                </Link>
                .
              </p>
              <p>this spring i&apos;m joining Eaton as a product development engineering co-op.</p>
              <p>i&apos;m from Salvadoran and Ecuadorian roots.</p>
            </div>

            <div className="mt-16 grid gap-12 text-base sm:text-lg md:grid-cols-2 md:gap-16">
              <section aria-labelledby="up-to-heading">
                <h2 id="up-to-heading" className="text-base text-muted sm:text-lg">
                  what i&apos;m up to:
                </h2>
                <NumberedList
                  labelledBy="up-to-heading"
                  items={aboutData.currently.map((item) => ({ key: item, content: item }))}
                />
              </section>

              <section aria-labelledby="create-heading">
                <h2 id="create-heading" className="text-base text-muted sm:text-lg">
                  what i like to create:
                </h2>
                <NumberedList
                  labelledBy="create-heading"
                  items={CREATE_ITEMS.map(({ before, label, href }) => ({
                    key: href,
                    content: (
                      <>
                        {before}
                        <Link href={href} className={LINK_CLASS}>
                          {label}
                        </Link>
                      </>
                    ),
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
