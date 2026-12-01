import Link from 'next/link';

import OverviewHero from '@/components/features/overview/OverviewHero';
import { aboutData } from '@/content/about';

const TAB_LINKS = [
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
  { href: '/education', label: 'education' },
  { href: '/me', label: 'me' },
] as const;

export default function Home() {
  return (
    <main id="main-content">
      <OverviewHero name={aboutData.name} role={aboutData.roleTitle} />

      <div id="intro" className="mx-auto max-w-2xl scroll-mt-8 px-5 py-20 sm:px-8">
        <div className="space-y-4 text-xl leading-relaxed text-ink sm:text-2xl">
          <p>hi! i&apos;m jossue.</p>
          <p>
            i study mechanical engineering with a minor in electrical at NJIT, and i like building
            things: robots, apps and communities.
          </p>
          <p>this spring i&apos;m joining Eaton as a product development engineering co-op.</p>
        </div>

        <section aria-labelledby="up-to-heading" className="mt-16">
          <h2 id="up-to-heading" className="text-sm text-muted">
            what i&apos;m up to
          </h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {aboutData.currently.map((item, i) => (
              <li key={item} className="flex gap-4 py-3">
                <span aria-hidden="true" className="w-6 font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <nav aria-label="Explore" className="mt-16">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {TAB_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
