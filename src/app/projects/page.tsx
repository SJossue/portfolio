import type { Metadata } from 'next';

import ProjectsIndex from '@/components/features/projects/ProjectsIndex';
import PageHeader from '@/components/features/site/PageHeader';
import { projects } from '@/content/projects';

const description =
  'Mechanical systems, AI infrastructure, and product builds, each a different way to break a problem down and refine it until it feels correct.';

export const metadata: Metadata = {
  title: 'Projects',
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects — Jossue Sarango', description, url: '/projects' },
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHeader
        title="How I build things"
        subtitle={`${projects.length} projects, from mechanical design to robotics and software`}
      />
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <ProjectsIndex projects={projects} />
      </div>
    </main>
  );
}
