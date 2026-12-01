import Link from 'next/link';

import PageBanner from '@/components/features/site/PageBanner';
import { aboutData } from '@/content/about';
import { contactLinks } from '@/content/contact';

import { splitBio } from './bio';
import { type MosaicPhoto, PhotoMosaic } from './PhotoMosaic';
import { Reveal } from './Reveal';

const ASPECTS = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[2/3]'];

const EXTRA_PHOTOS: Array<{ src: string; alt: string }> = [
  { src: '/social/accord-mechanic-work.jpg', alt: 'Working on my Honda Accord' },
  { src: '/social/jossue-governor-selfie.jpg', alt: 'Selfie with the governor' },
  { src: '/social/jossue-njit-president.jpg', alt: 'With the NJIT president' },
  { src: '/social/accord-suspension.jpg', alt: 'Accord suspension build' },
  { src: '/social/jossue-mayor-photo.jpg', alt: 'With the mayor' },
  { src: '/work/PSEG-intern.jpg', alt: 'During my PSEG internship' },
  { src: '/social/jossue-primark-selfie.jpg', alt: 'Selfie at Primark' },
  { src: '/social/shpe-convention.png', alt: 'At the SHPE national convention' },
];

const ABOUT_ALTS = [
  'SHPE NJIT e-board meeting',
  'Jossue Sarango headshot',
  'Crossed-arms headshots of Jossue',
  'Jossue headshot with hands together',
  'Jossue with his Honda Accord, together',
  'Jossue with his Honda Accord',
];

const photos: MosaicPhoto[] = [
  ...aboutData.images.map((src, i) => ({ src, alt: ABOUT_ALTS[i] ?? aboutData.name })),
  ...EXTRA_PHOTOS,
].map((photo, i) => ({ ...photo, aspect: ASPECTS[i % ASPECTS.length] }));

const eyebrow = 'font-mono text-xs uppercase tracking-[0.2em] text-muted';
const linkClass =
  'rounded-sm underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export default function MePage() {
  const paragraphs = splitBio(aboutData.bio);

  return (
    <main id="main-content" className="text-ink">
      <PageBanner
        image="/social/jossue-accord-photo-together.jpg"
        alt="Jossue with his Honda Accord"
        title="a bit about me"
        subtitle={`${aboutData.name} · ${aboutData.roleTitle} · ${aboutData.ethnicity}`}
      />
      <div className="mx-auto max-w-5xl px-5 pb-12 sm:px-8">
        <section aria-label="Bio" className="mt-2 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed">
            {paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div>
              <h2 className={eyebrow}>currently</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {aboutData.currently.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="me-photos" className="mt-20">
          <h2 id="me-photos" className={`${eyebrow} mb-6`}>
            photos
          </h2>
          <PhotoMosaic photos={photos} />
        </section>

        <section aria-labelledby="me-skills" className="mt-20 border-t border-line pt-10">
          <h2 id="me-skills" className={`${eyebrow} mb-8`}>
            skills &amp; languages
          </h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {aboutData.skills.map((group) => (
              <Reveal key={group.category}>
                <dt className="text-sm font-medium">{group.category}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  {group.items.join(' · ')}
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        <section aria-labelledby="me-highlights" className="mt-16 border-t border-line pt-10">
          <h2 id="me-highlights" className={`${eyebrow} mb-8`}>
            highlights
          </h2>
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {aboutData.highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="mt-1 text-lg font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="me-contact" className="mt-16 border-t border-line pt-10">
          <h2 id="me-contact" className={`${eyebrow} mb-6`}>
            say hi
          </h2>
          <p className="max-w-xl text-2xl font-medium tracking-tight">
            Want to talk engineering, robotics, or cars?{' '}
            <Link href="/book" className="text-accent underline underline-offset-4">
              Book a chat
            </Link>
            .
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {contactLinks.map((link) => {
              const external = link.href.startsWith('http');
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={linkClass}
                    aria-label={
                      link.id === 'resume'
                        ? 'Resume (PDF)'
                        : link.id === 'email'
                          ? 'Email Jossue'
                          : `${link.label} (opens in a new tab)`
                    }
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
