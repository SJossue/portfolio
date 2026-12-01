import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

import EducationSummary from '@/components/features/education/EducationSummary';
import { lightMdxComponents } from '@/components/features/education/light-mdx';
import ResearchEntryCard from '@/components/features/education/ResearchEntryCard';
import Reveal from '@/components/features/education/Reveal';
import PageBanner from '@/components/features/site/PageBanner';
import type { EducationData } from '@/content/education';
import type { Hackathon } from '@/content/hackathons';
import type { ResearchEntry } from '@/content/research';

interface Props {
  education: EducationData;
  research: ResearchEntry[];
  hackathons: Hackathon[];
}

const heading = 'text-2xl font-bold tracking-tight text-ink';

export default function EducationPage({ education, research, hackathons }: Props) {
  return (
    <main id="main-content" className="bg-paper pb-24 text-ink">
      <PageBanner
        image="/jossue/taiwan-panelist.jpg"
        alt="Jossue speaking as a panelist in Taiwan"
        title="where i study and what i’ve learned"
        subtitle="mechanical engineering at NJIT, research, and hackathons"
      />
      <div className="mx-auto max-w-5xl space-y-20 px-4 sm:px-8">
        <Reveal>
          <EducationSummary data={education} />
        </Reveal>

        {education.coursework.length ? (
          <Reveal>
            <section aria-labelledby="coursework-heading">
              <h2 id="coursework-heading" className={heading}>
                coursework
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {education.coursework.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-line px-3 py-1 text-sm text-muted"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ) : null}

        {education.honors.length ? (
          <Reveal>
            <section aria-labelledby="honors-heading">
              <h2 id="honors-heading" className={heading}>
                honors &amp; certifications
              </h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {education.honors.map((h) => (
                  <li key={h} className="py-3 text-ink">
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ) : null}

        <section aria-labelledby="research-heading">
          <Reveal>
            <h2 id="research-heading" className={heading}>
              research
            </h2>
          </Reveal>
          <div className="mt-6 space-y-12">
            {research.map((entry) => (
              <Reveal key={entry.id}>
                <ResearchEntryCard entry={entry}>
                  <MDXRemote
                    source={entry.body}
                    components={lightMdxComponents}
                    options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
                  />
                </ResearchEntryCard>
              </Reveal>
            ))}
          </div>
        </section>

        {hackathons.length ? (
          <section aria-labelledby="hackathons-heading">
            <Reveal>
              <h2 id="hackathons-heading" className={heading}>
                hackathons
              </h2>
              <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {hackathons.map((h) => (
                  <li key={h.id}>
                    <div className="bg-line/40 relative aspect-[3/4] overflow-hidden rounded-sm">
                      <Image
                        src={h.image}
                        alt={`${h.name}, ${h.location}`}
                        fill
                        sizes="(min-width: 640px) 22vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-2 text-sm text-ink">{h.name}</p>
                    <p className="font-mono text-xs text-muted">{h.location}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        ) : null}
      </div>
    </main>
  );
}
