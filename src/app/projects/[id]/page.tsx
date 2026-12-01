import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import CaseStudy from '@/components/features/projects/CaseStudy';
import { firstSentence } from '@/components/features/projects/helpers';
import { projects } from '@/content/projects';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const description = firstSentence(project.description);
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${id}` },
    openGraph: {
      title: `${project.title} — Jossue Sarango`,
      description,
      url: `/projects/${id}`,
      ...(project.heroImage ? { images: [project.heroImage] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main-content">
      <CaseStudy project={projects[index]} prev={prev} next={next} />
    </main>
  );
}
