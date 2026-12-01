import type { Metadata } from 'next';

import ExperienceList from '@/components/features/experience/ExperienceList';
import ResumePeel from '@/components/features/experience/ResumePeel';
import PageHeader from '@/components/features/site/PageHeader';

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
    <main id="main-content" className="relative min-h-screen bg-paper pb-24 text-ink">
      <ResumePeel pdfUrl="/resume/Sarango_Jossue_Resume.pdf" peekSrc="/resume/resume-peek.webp" />
      <PageHeader
        title="where i’ve worked and led"
        subtitle="engineering teams, program work, and student leadership"
      />
      <div className="mx-auto max-w-4xl px-6">
        <ExperienceList />
      </div>
    </main>
  );
}
