import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

import EducationSummary from '@/components/features/research/EducationSummary';
import { lightMdxComponents } from '@/components/features/research/light-mdx';
import ResearchEntryCard from '@/components/features/research/ResearchEntryCard';
import Reveal from '@/components/features/research/Reveal';
import PageHeader from '@/components/features/site/PageHeader';
import type { EducationData } from '@/content/education';
import type { ResearchEntry } from '@/content/research';

interface Props {
  education: EducationData;
  research: ResearchEntry[];
}

const heading = 'text-2xl font-bold tracking-tight text-ink';

export default function ResearchPage({ education, research }: Props) {
  return (
    <main id="main-content" className="bg-paper pb-24 text-ink">
      <PageHeader
        title="Academic Research"
        subtitle="Questions I couldn’t leave alone, and what I found digging for the why."
      />
      <div className="mx-auto max-w-5xl space-y-20 px-4 sm:px-8">
        <section aria-label="Research papers" className="space-y-12">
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
        </section>

        <section
          aria-labelledby="education-heading"
          className="space-y-12 border-t border-line pt-16"
        >
          <h2 id="education-heading" className={heading}>
            Education
          </h2>
          <Reveal>
            <EducationSummary data={education} />
          </Reveal>

          {education.coursework.length ? (
            <Reveal>
              <section aria-labelledby="coursework-heading">
                <h3 id="coursework-heading" className="text-lg font-semibold text-ink">
                  Coursework
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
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
                <h3 id="honors-heading" className="text-lg font-semibold text-ink">
                  Honors &amp; certifications
                </h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {education.honors.map((h) => (
                    <li key={h} className="py-3 text-ink">
                      {h}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ) : null}
        </section>
      </div>
    </main>
  );
}
