import type { Metadata } from 'next';

import ExperienceList from '@/components/features/experience/ExperienceList';
import PageBanner from '@/components/features/site/PageBanner';

const DESCRIPTION =
  'Engineering roles, program management, and leadership across industry, campus, and public service.';

export const metadata: Metadata = {
  title: 'Experience',
  description: DESCRIPTION,
  alternates: { canonical: '/experience' },
  openGraph: {
    title: 'Experience — Jossue Sarango',
    description: DESCRIPTION,
    url: '/experience',
  },
};

export default function ExperiencePage() {
  return (
    <main id="main-content" className="min-h-screen bg-paper pb-24 text-ink">
      <PageBanner
        image="/work/PSEG-transformer.jpg"
        alt="Jossue at a PSEG transformer site during his internship"
        title="where i’ve worked and led"
        subtitle="engineering teams, program work, and student leadership"
      />
      <div className="mx-auto max-w-4xl px-6">
        <ExperienceList />
      </div>
    </main>
  );
}
