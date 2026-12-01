import Image from 'next/image';
import Link from 'next/link';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import { imageDimensions } from '@/content/project-media';
import type { Project } from '@/content/projects';

import { BeforeAfterSlider } from './BeforeAfterSlider';
import { buildExternalLinks, resolveHeroHackathon } from './helpers';

const label = 'font-mono text-xs uppercase tracking-[0.25em] text-accent';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line pt-8 md:grid-cols-[10rem_1fr] md:gap-10">
      <h2 className={label}>{title}</h2>
      <div className="max-w-prose leading-relaxed text-ink">{children}</div>
    </section>
  );
}

function Gallery({ images, title }: { images: string[]; title: string }) {
  const allPortrait = images.every((src) => {
    const [w, h] = imageDimensions[src] ?? [16, 9];
    return h / w >= 1.2;
  });
  const cols = images.length === 4 ? 2 : Math.min(images.length, 3);
  const lightboxImages = images.map((src, i) => ({ src, alt: `${title} — image ${i + 1}` }));
  return (
    <div
      className={allPortrait ? 'grid gap-3' : 'columns-1 gap-4 sm:columns-2'}
      style={allPortrait ? { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` } : undefined}
    >
      {images.map((src, i) => {
        const [w, h] = imageDimensions[src] ?? [1600, 900];
        return (
          <figure
            key={src}
            className={`bg-ink/5 overflow-hidden rounded-xl border border-line ${
              allPortrait ? '' : 'mb-4 [break-inside:avoid]'
            }`}
          >
            <LightboxTrigger
              images={lightboxImages}
              index={i}
              className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <Image
                src={src}
                alt={`${title} — image ${i + 1}`}
                width={w}
                height={h}
                sizes={
                  allPortrait
                    ? `(min-width: 1024px) ${Math.round(60 / cols)}vw, ${Math.round(92 / cols)}vw`
                    : '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw'
                }
                className="h-auto w-full"
              />
            </LightboxTrigger>
          </figure>
        );
      })}
    </div>
  );
}

function LinkList({ project }: { project: Project }) {
  const links = buildExternalLinks(project);
  if (links.length === 0 && !project.report) return null;
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ label: text, url, locked }) => (
        <li key={url}>
          {locked ? (
            <span
              title="Private repository — not publicly accessible"
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted"
            >
              {text}
              <span className="font-mono text-[10px] uppercase tracking-wider">Private</span>
            </span>
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {text} <span aria-hidden>&nearr;</span>
            </a>
          )}
        </li>
      ))}
      {project.report ? (
        <li>
          <a
            href={project.report.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {project.report.label ?? 'Report'}
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
              PDF{project.report.pages ? ` · ${project.report.pages}p` : ''}
            </span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}

const pagerLink =
  'group block rounded-xl border border-line p-5 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export default function CaseStudy({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project;
  next: Project;
}) {
  const hackathon = resolveHeroHackathon(project);
  const banner = hackathon
    ? {
        text: hackathon.name,
        place: hackathon.location,
        award: 'award' in hackathon ? hackathon.award : undefined,
      }
    : project.banner
      ? { text: project.banner.name, place: project.banner.location, award: undefined }
      : null;

  return (
    <article className="mx-auto max-w-5xl px-5 pb-8 pt-24 sm:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 rounded font-mono text-sm text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span aria-hidden>&larr;</span> all projects
      </Link>

      <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {project.title}
      </h1>
      {banner ? (
        <p className="mt-3 font-mono text-sm text-muted">
          {banner.award ? <span className="text-accent">{banner.award} · </span> : null}
          {banner.text} · {banner.place}
        </p>
      ) : null}
      <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{project.description}</p>

      {project.heroImage ? (
        <div className="bg-ink/5 relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 64rem, 100vw"
            priority
            className="object-cover"
            style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined}
          />
        </div>
      ) : null}

      <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-12 space-y-8">
        {project.scope ? <Section title="Scope">{project.scope}</Section> : null}
        {project.approach ? <Section title="Approach">{project.approach}</Section> : null}
        {project.outcome ? <Section title="Outcome">{project.outcome}</Section> : null}
        {project.lessons?.length ? (
          <Section title="Lessons">
            <ul className="list-disc space-y-2 pl-5">
              {project.lessons.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Section>
        ) : null}
        {project.beforeAfter ? (
          <section className="border-t border-line pt-8">
            <h2 className={`${label} mb-4`}>Before / After</h2>
            <BeforeAfterSlider
              before={project.beforeAfter.before}
              after={project.beforeAfter.after}
              beforeLabel={project.beforeAfter.beforeLabel}
              afterLabel={project.beforeAfter.afterLabel}
              aspectRatio={project.beforeAfter.aspectRatio}
              alt={project.title}
            />
          </section>
        ) : null}
        {project.images?.length ? (
          <section className="border-t border-line pt-8">
            <h2 className={`${label} mb-4`}>Gallery</h2>
            <Gallery images={project.images} title={project.title} />
          </section>
        ) : null}
        <section className="border-t border-line pt-8" aria-label="Links">
          <LinkList project={project} />
        </section>
      </div>

      <nav aria-label="More projects" className="mt-16 grid gap-4 sm:grid-cols-2">
        <Link href={`/projects/${prev.id}`} className={pagerLink}>
          <span className="font-mono text-xs text-muted">&larr; previous</span>
          <span className="mt-1 block font-bold text-ink group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
        <Link href={`/projects/${next.id}`} className={`${pagerLink} sm:text-right`}>
          <span className="font-mono text-xs text-muted">next &rarr;</span>
          <span className="mt-1 block font-bold text-ink group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
