import Image from 'next/image';
import Link from 'next/link';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import { getNarrative } from '@/content/narratives';
import type { NarrativeSection } from '@/content/project-narratives';
import type { Project } from '@/content/projects';

import { BeforeAfterSlider } from './BeforeAfterSlider';
import { type Figure, type FigureGroup, planFigures } from './figures';
import { buildExternalLinks, firstSentence, resolveHeroHackathon } from './helpers';
import { ImageCarousel } from './ImageCarousel';

const heading = 'font-heading text-[1.35rem] font-semibold tracking-tight text-black';
const body = 'space-y-4 text-[0.9rem] leading-[1.8] text-black';

/** A lone portrait stays narrow so a tall image is never stretched across the column. */
const SOLO_WIDTH = { landscape: 'w-full', square: 'w-[70%]', portrait: 'w-[45%]' } as const;

const caption = 'mt-3 text-center font-code text-xs leading-snug text-black';

type LightboxSet = { src: string; alt: string }[];

function ZoomButton({
  lightbox,
  index,
  className,
  children,
}: {
  lightbox: LightboxSet;
  index: number;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <LightboxTrigger
      images={lightbox}
      index={index}
      className={`cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {children}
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
  lightbox: LightboxSet;
}) {
  const indexOf = (f: Figure) => all.findIndex((x) => x.src === f.src);
  const alt = (f: Figure) => `${title}: ${f.caption}`;

  if (group.kind === 'solo') {
    const [figure] = group.figures;
    return (
      <figure className="my-8">
        <div className={`mx-auto ${SOLO_WIDTH[figure.orientation]}`}>
          <ZoomButton lightbox={lightbox} index={indexOf(figure)} className="block w-full">
            <Image
              src={figure.src}
              alt={alt(figure)}
              width={figure.width}
              height={figure.height}
              sizes="(min-width: 1024px) 800px, 92vw"
              className="h-auto w-full"
            />
          </ZoomButton>
        </div>
        <figcaption className={caption}>{figure.caption}</figcaption>
      </figure>
    );
  }

  // Two landscape or square images share one tile shape (cropped to fit) so they line up.
  if (group.kind === 'pair') {
    return (
      <div className="my-8 grid grid-cols-2 gap-3 sm:gap-5">
        {group.figures.map((figure) => (
          <figure key={figure.src}>
            <ZoomButton
              lightbox={lightbox}
              index={indexOf(figure)}
              className="bg-ink/5 relative block aspect-[5/3] w-full overflow-hidden"
            >
              <Image
                src={figure.src}
                alt={alt(figure)}
                fill
                sizes="(min-width: 1024px) 400px, 46vw"
                className="object-cover"
              />
            </ZoomButton>
            <figcaption className={caption}>{figure.caption}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  // Vertical images go up to three across at their natural proportions.
  const n = group.figures.length;
  return (
    <div
      className={`mx-auto my-8 grid items-start gap-3 sm:gap-5 ${n === 2 ? 'max-w-[66%]' : ''}`}
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
    >
      {group.figures.map((figure) => (
        <figure key={figure.src}>
          <ZoomButton lightbox={lightbox} index={indexOf(figure)} className="block w-full">
            <Image
              src={figure.src}
              alt={alt(figure)}
              width={figure.width}
              height={figure.height}
              sizes="(min-width: 1024px) 266px, 30vw"
              className="h-auto w-full"
            />
          </ZoomButton>
          <figcaption className={caption}>{figure.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const linkButton =
  'flex items-center justify-center gap-2 border border-ink/70 px-4 py-3 text-center font-code text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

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
                className="flex cursor-not-allowed items-center justify-center gap-2 border border-line px-4 py-3 font-code text-xs uppercase tracking-wider text-muted"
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

  const narrative = getNarrative(project.id);
  const summary = narrative?.summary ?? firstSentence(project.description);
  const sections: NarrativeSection[] = narrative
    ? narrative.sections
    : [
        project.scope ? { title: 'The Challenge', paragraphs: [project.scope] } : null,
        project.approach ? { title: 'The Approach', paragraphs: [project.approach] } : null,
        project.outcome ? { title: 'The Results', paragraphs: [project.outcome] } : null,
      ].filter((section): section is NarrativeSection => section !== null);

  const plan = planFigures(project, sections.length);
  const lightbox = plan.all.map((f) => ({ src: f.src, alt: `${project.title}: ${f.caption}` }));
  const inline = (slot: number) =>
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
    <article className="mx-auto max-w-[50rem] px-5 pb-8 pt-24 font-body sm:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 rounded font-code text-sm text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span aria-hidden>&larr;</span> All projects
      </Link>

      <header className="mt-10 text-center">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-black sm:text-4xl">
          {project.title}
        </h1>
        <p className="mx-auto mt-8 max-w-[34rem] font-code text-sm leading-relaxed text-black">
          {summary}
        </p>
        {banner ? (
          <p className="mt-4 font-code text-xs text-muted">
            {banner.award ? <span className="text-accent">{banner.award} · </span> : null}
            {banner.text}
            {banner.place ? ` · ${banner.place}` : null}
          </p>
        ) : null}
        <ul
          aria-label="Tech stack"
          className="mx-auto mt-4 flex max-w-[34rem] flex-wrap justify-center gap-x-3 gap-y-1 font-code text-xs text-muted"
        >
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </header>

      <div className="mt-14">
        {sections.map((section, i) => (
          <section key={section.title} className={i === 0 ? undefined : 'mt-12'}>
            <h2 className={heading}>{section.title}</h2>
            <div className={`mt-3 ${body}`}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {i === sections.length - 1 && project.beforeAfter ? (
              <figure className="my-8">
                <BeforeAfterSlider
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                  beforeLabel={project.beforeAfter.beforeLabel}
                  afterLabel={project.beforeAfter.afterLabel}
                  aspectRatio={project.beforeAfter.aspectRatio}
                  alt={project.title}
                />
                <figcaption className={caption}>Drag to compare before and after</figcaption>
              </figure>
            ) : null}
            {inline(i)}
          </section>
        ))}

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

      <p className="mt-20 text-center font-code text-sm text-ink">
        Let&apos;s make something amazing.
      </p>

      <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href={`/projects/${prev.id}`} className={pagerLink}>
          <span className="font-code text-xs text-muted">&larr; previous</span>
          <span className="mt-1 block font-heading font-semibold text-ink">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.id}`} className={`${pagerLink} sm:text-right`}>
          <span className="font-code text-xs text-muted">next &rarr;</span>
          <span className="mt-1 block font-heading font-semibold text-ink">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
