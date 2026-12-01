import type { Metadata } from 'next';

import EducationPage from '@/components/features/education/EducationPage';
import { educationData } from '@/content/education';
import { hackathons } from '@/content/hackathons';
import { researchData } from '@/content/research';

export const metadata: Metadata = {
  title: 'Education',
  description: 'Mechanical engineering at NJIT, honors, certifications, and research.',
  alternates: { canonical: '/education' },
  openGraph: {
    title: 'Education — Jossue Sarango',
    description: 'Mechanical engineering at NJIT, honors, certifications, and research.',
    url: '/education',
  },
};

export default function Page() {
  return (
    <EducationPage education={educationData} research={researchData} hackathons={hackathons} />
  );
}
