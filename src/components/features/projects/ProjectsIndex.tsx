import Image from 'next/image';
import Link from 'next/link';

import type { Project } from '@/content/projects';

import { firstSentence, trimStatement } from './helpers';
import Reveal from './Reveal';

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="bg-ink/5 relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line">
        {project.heroImage ? (
          <Image
            src={project.heroImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined}
          />
        ) : null}
      </div>
      <h2 className="mt-4 font-heading text-xl font-semibold tracking-tight text-ink group-hover:text-accent">
        {project.title}
      </h2>
      <p className="mt-1.5 font-body leading-relaxed text-muted">
        {firstSentence(project.description)}
      </p>
      <p className="mt-3 font-code text-xs leading-relaxed text-muted">
        <span className="text-accent">tools</span> · {project.techStack.slice(0, 4).join(', ')}
      </p>
    </Link>
  );
}

/** Ben-style alternating rows: a project card on one side, a large outcome
 *  statement on the other (stacked on mobile). */
export default function ProjectsIndex({ projects }: { projects: Project[] }) {
  return (
    <ul className="space-y-20 sm:space-y-28">
      {projects.map((project, i) => {
        const flip = i % 2 === 1;
        const statement = project.highlight ?? project.outcome ?? project.description;
        return (
          <li key={project.id}>
            <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={flip ? 'lg:order-2' : undefined}>
                <ProjectCard project={project} priority={i === 0} />
              </div>
              <p
                className={`font-heading text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl ${
                  flip ? 'lg:order-1' : ''
                }`}
              >
                {trimStatement(statement)}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
