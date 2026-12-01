import Image from 'next/image';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import { experienceData, type ExperienceEntry } from '@/content/experience';

import Reveal from './Reveal';

const BANDS: { section: ExperienceEntry['section']; label: string }[] = [
  { section: 'experience', label: 'work' },
  { section: 'leadership', label: 'leadership' },
];

/** Roles whose period starts after today's term are labelled as upcoming (Eaton). */
const UPCOMING_IDS = new Set(['eaton']);

/** Up to three initials from the significant words in the company name. */
export function monogram(company: string): string {
  const acronym = company.match(/\(([A-Z][A-Za-z.&]{1,6})\)/);
  if (acronym) return acronym[1].replace(/\./g, '').toUpperCase();

  const stop = new Set(['at', 'of', 'the', 'and', 'for', 'a']);
  return company
    .replace(/\(.*?\)/g, ' ')
    .split(/[\s.]+/)
    .filter((w) => w && !stop.has(w.toLowerCase()))
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function OrgLogo({ entry }: { entry: ExperienceEntry }) {
  if (entry.logo) {
    return (
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line bg-white p-1.5">
        <Image
          src={entry.logo}
          alt={`${entry.company} logo`}
          fill
          sizes="44px"
          className="object-contain"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-sm font-semibold text-accent"
    >
      {monogram(entry.company)}
    </div>
  );
}

function Photos({ entry }: { entry: ExperienceEntry }) {
  if (!entry.images?.length) return null;
  const lightbox = entry.images.map(({ src, alt }) => ({ src, alt }));
  return (
    <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
      {entry.images.map((image, i) => (
        <li key={image.src}>
          <LightboxTrigger
            images={lightbox}
            index={i}
            className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-line"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 18vw, 30vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </LightboxTrigger>
        </li>
      ))}
    </ul>
  );
}

function Entry({ entry }: { entry: ExperienceEntry }) {
  const upcoming = UPCOMING_IDS.has(entry.id);
  return (
    <Reveal className="border-t border-line py-8">
      <div className="flex gap-4">
        <OrgLogo entry={entry} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-ink">{entry.role}</h3>
          <p className="text-sm text-muted">{entry.company}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {entry.period}
            {upcoming ? <span className="ml-2 text-accent">upcoming</span> : null}
          </p>
        </div>
      </div>

      <Photos entry={entry} />

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills and tools">
        {entry.techStack.map((tech) => (
          <li
            key={tech}
            className="bg-ink/5 rounded-md px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function ExperienceList() {
  return (
    <>
      {BANDS.map(({ section, label }) => (
        <section key={section} aria-labelledby={`band-${section}`} className="mt-12 first:mt-0">
          <h2 id={`band-${section}`} className="mb-4 text-sm lowercase tracking-wide text-accent">
            {label}
          </h2>
          <ol>
            {experienceData
              .filter((e) => e.section === section)
              .map((entry) => (
                <Entry key={entry.id} entry={entry} />
              ))}
          </ol>
        </section>
      ))}
    </>
  );
}
