import type { Metadata } from 'next';

import ExperienceList from '@/components/features/experience/ExperienceList';
import { ResumeCard, ResumeViewer } from '@/components/features/experience/ResumePanel';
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

const RESUME_URL = '/resume/Sarango_Jossue_Resume.pdf';
const RESUME_IMAGE = '/resume/resume.webp';

export default function ExperiencePage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[3fr_2fr]"
    >
      <div className="pb-24">
        <PageHeader
          title="Where I’ve worked and led"
          subtitle="Engineering teams, program work, and student leadership"
        />
        <div className="lg:hidden">
          <ResumeCard pdfUrl={RESUME_URL} imageSrc={RESUME_IMAGE} />
        </div>
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <ExperienceList />
        </div>
      </div>
      <aside
        aria-label="Resume"
        className="hidden border-l border-line bg-[#f6f5f2] lg:sticky lg:top-0 lg:block lg:h-dvh lg:self-start lg:px-10 lg:pb-10 lg:pt-24"
      >
        <ResumeViewer pdfUrl={RESUME_URL} imageSrc={RESUME_IMAGE} />
      </aside>
    </main>
  );
}
