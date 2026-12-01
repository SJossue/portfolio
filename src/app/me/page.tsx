import type { Metadata } from 'next';

import MePage from '@/components/features/me/MePage';

const description =
  'Mechanical design engineer, first-generation college student, and car guy. Photos, skills, and how to reach me.';

export const metadata: Metadata = {
  title: 'Me',
  description,
  alternates: { canonical: '/me' },
  openGraph: { title: 'Me — Jossue Sarango', description, url: '/me' },
};

export default function Page() {
  return <MePage />;
}
