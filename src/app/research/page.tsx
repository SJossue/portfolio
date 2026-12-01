import type { Metadata } from 'next';

import ResearchPage from '@/components/features/research/ResearchPage';
import { educationData } from '@/content/education';
import { researchData } from '@/content/research';

const description =
  'Research papers on electric aviation and urban mobility, plus mechanical engineering at NJIT, coursework, honors, and certifications.';

export const metadata: Metadata = {
  title: 'Research',
  description,
  alternates: { canonical: '/research' },
  openGraph: {
    title: 'Research — Jossue Sarango',
    description,
    url: '/research',
  },
};

export default function Page() {
  return <ResearchPage education={educationData} research={researchData} />;
}
