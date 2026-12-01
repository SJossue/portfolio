import type { Metadata } from 'next';

import ProjectsIndex from '@/components/features/projects/ProjectsIndex';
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
    <main id="main-content" className="mx-auto max-w-6xl px-5 pb-8 pt-24 sm:px-8">
      <h1 className="font-mono text-sm uppercase tracking-[0.25em] text-accent">projects</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        {projects.length} builds across mechanical design, robotics, and software. Pick one to read
        how it came together.
      </p>
      <ProjectsIndex projects={projects} />
    </main>
  );
}
