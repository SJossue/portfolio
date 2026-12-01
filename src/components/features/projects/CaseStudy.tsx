import Image from 'next/image';
import Link from 'next/link';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import type { Project } from '@/content/projects';

import { BeforeAfterSlider } from './BeforeAfterSlider';
import { type Figure, type FigureGroup, planFigures, type Slot } from './figures';
import { buildExternalLinks, firstSentence, resolveHeroHackathon } from './helpers';
import { ImageCarousel } from './ImageCarousel';

const heading = 'text-xl font-semibold tracking-tight text-ink';
const body = 'space-y-4 text-[0.95rem] leading-relaxed text-ink/80';

/** Width cap per orientation so tall or square images are never stretched across the column. */
const SOLO_WIDTH = { landscape: 'w-full', square: 'w-[70%]', portrait: 'w-[45%]' } as const;

function FigureImage({
  figure,
  title,
  sizes,
  lightbox,
  index,
}: {
  figure: Figure;
  title: string;
  sizes: string;
  lightbox: { src: string; alt: string }[];
  index: number;
}) {
  return (
    <LightboxTrigger
      images={lightbox}
      index={index}
      className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Image
        src={figure.src}
        alt={`${title}: ${figure.caption}`}
        width={figure.width}
        height={figure.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </LightboxTrigger>
  );
}

function FigureGroupView({
  group,
  title,
  all,
  lightbox,
}: {
  group: FigureGroup;
  title: string;
  all: Figure[];
  lightbox: { src: string; alt: string }[];
}) {
  const indexOf = (f: Figure) => all.findIndex((x) => x.src === f.src);

  if (group.kind === 'solo') {
    const [figure] = group.figures;
    return (
      <figure className="my-8">
        <div className={`mx-auto ${SOLO_WIDTH[figure.orientation]}`}>
          <FigureImage
            figure={figure}
            title={title}
            sizes="(min-width: 1024px) 800px, 92vw"
            lightbox={lightbox}
            index={indexOf(figure)}
          />
        </div>
        <figcaption className="mt-2 text-center font-mono text-xs text-muted">
          {figure.caption}
        </figcaption>
      </figure>
    );
  }

  const cols = group.kind === 'pair' ? 2 : group.figures.length;
  return (
    <figure className="my-8">
      <div
        className={`grid items-start gap-2 ${
          group.kind === 'strip'
            ? 'mx-auto max-w-[85%]'
            : group.figures.every((f) => f.orientation === 'portrait')
              ? 'mx-auto max-w-[65%]'
              : ''
        }`}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {group.figures.map((figure) => (
          <div key={figure.src}>
            <FigureImage
              figure={figure}
              title={title}
              sizes={`(min-width: 1024px) ${Math.round(800 / cols)}px, ${Math.round(92 / cols)}vw`}
              lightbox={lightbox}
              index={indexOf(figure)}
            />
            {group.kind === 'pair' ? (
              <p className="mt-2 text-center font-mono text-xs text-muted">{figure.caption}</p>
            ) : null}
          </div>
        ))}
      </div>
      {group.kind === 'strip' ? (
        <figcaption className="mt-2 text-center font-mono text-xs text-muted">
          {group.figures.map((f) => f.caption).join(' · ')}
        </figcaption>
      ) : null}
    </figure>
  );
}

const linkButton =
  'flex items-center justify-center gap-2 border border-ink/70 px-4 py-3 text-center font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

function RelatedLinks({ project }: { project: Project }) {
  const links = buildExternalLinks(project);
  if (links.length === 0 && !project.report) return null;
  return (
    <section aria-labelledby="related-links" className="mt-16">
      <h2 id="related-links" className={heading}>
        Related Links
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map(({ label, url, locked }) => (
          <li key={url}>
            {locked ? (
              <span
                title="Private repository — not publicly accessible"
                aria-disabled="true"
                className="flex cursor-not-allowed items-center justify-center gap-2 border border-line px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted"
              >
                {label} · private
              </span>
            ) : (
              <a href={url} target="_blank" rel="noopener noreferrer" className={linkButton}>
                {label} <span aria-hidden>↗</span>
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
              className={linkButton}
            >
              {project.report.label ?? 'Read the report'}
              <span className="text-muted">
                PDF{project.report.pages ? ` · ${project.report.pages}p` : ''}
              </span>
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

const pagerLink =
  'group block border border-line p-5 transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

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

  const plan = planFigures(project);
  const lightbox = plan.all.map((f) => ({ src: f.src, alt: `${project.title}: ${f.caption}` }));
  const inline = (slot: Slot) =>
    (plan.bySlot[slot] ?? []).map((group, i) => (
      <FigureGroupView
        key={`${slot}-${i}`}
        group={group}
        title={project.title}
        all={plan.all}
        lightbox={lightbox}
      />
    ));
  const carouselStart = plan.all.length - plan.carousel.length;

  return (
    <article className="mx-auto max-w-[50rem] px-5 pb-8 pt-24 sm:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 rounded font-mono text-sm text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span aria-hidden>&larr;</span> all projects
      </Link>

      <header className="mt-10 text-center">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-6xl">
          {project.title}
        </h1>
        <p className="mx-auto mt-8 max-w-[34rem] font-mono text-sm leading-relaxed text-ink">
          {firstSentence(project.description)}
        </p>
        {banner ? (
          <p className="mt-4 font-mono text-xs text-muted">
            {banner.award ? <span className="text-accent">{banner.award} · </span> : null}
            {banner.text} · {banner.place}
          </p>
        ) : null}
        <ul
          aria-label="Tech stack"
          className="mx-auto mt-4 flex max-w-[34rem] flex-wrap justify-center gap-x-3 gap-y-1 font-mono text-xs text-muted"
        >
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </header>

      <div className="mt-14">
        {project.scope ? (
          <section>
            <h2 className={heading}>The Challenge</h2>
            <div className={`mt-3 ${body}`}>
              <p>{project.scope}</p>
            </div>
            {inline('scope')}
          </section>
        ) : null}

        {project.approach ? (
          <section className="mt-12">
            <h2 className={heading}>The Approach</h2>
            <div className={`mt-3 ${body}`}>
              <p>{project.approach}</p>
            </div>
            {inline('approach')}
          </section>
        ) : null}

        {project.outcome ? (
          <section className="mt-12">
            <h2 className={heading}>The Results</h2>
            <div className={`mt-3 ${body}`}>
              <p>{project.outcome}</p>
            </div>
            {project.beforeAfter ? (
              <figure className="my-8">
                <BeforeAfterSlider
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                  beforeLabel={project.beforeAfter.beforeLabel}
                  afterLabel={project.beforeAfter.afterLabel}
                  aspectRatio={project.beforeAfter.aspectRatio}
                  alt={project.title}
                />
                <figcaption className="mt-2 text-center font-mono text-xs text-muted">
                  Drag to compare before and after
                </figcaption>
              </figure>
            ) : null}
            {inline('outcome')}
          </section>
        ) : null}

        {project.lessons?.length ? (
          <section className="mt-12">
            <h2 className={heading}>What I Learned</h2>
            <ul className={`mt-3 list-disc pl-5 ${body}`}>
              {project.lessons.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {plan.carousel.length > 0 ? (
          <section aria-labelledby="gallery-heading" className="mt-16">
            <h2 id="gallery-heading" className={`${heading} mb-4`}>
              Gallery
            </h2>
            <ImageCarousel
              slides={plan.carousel.map((f) => ({
                src: f.src,
                alt: `${project.title}: ${f.caption}`,
                caption: f.caption,
              }))}
              lightbox={lightbox}
              startIndex={carouselStart}
            />
          </section>
        ) : null}

        <RelatedLinks project={project} />
      </div>

      <p className="mt-20 text-center font-mono text-sm text-ink">
        let&apos;s make something amazing.
      </p>

      <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href={`/projects/${prev.id}`} className={pagerLink}>
          <span className="font-mono text-xs text-muted">&larr; previous</span>
          <span className="mt-1 block font-semibold text-ink">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.id}`} className={`${pagerLink} sm:text-right`}>
          <span className="font-mono text-xs text-muted">next &rarr;</span>
          <span className="mt-1 block font-semibold text-ink">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
