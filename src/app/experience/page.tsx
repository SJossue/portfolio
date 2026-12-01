import type { Metadata } from 'next';

import ExperienceList from '@/components/features/experience/ExperienceList';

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
    <main id="main-content" className="min-h-screen bg-paper px-6 pb-24 pt-24 text-ink">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight">experience</h1>
        <p className="mt-3 max-w-xl text-muted">
          Where I have built, led, and learned: engineering teams, program work, and student
          leadership.
        </p>
        <ExperienceList />
      </div>
    </main>
  );
}
