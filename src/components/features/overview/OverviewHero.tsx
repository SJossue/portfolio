'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { INTRO_DONE_EVENT } from './IntroOverlay';
import { useHeroShrink } from './useHeroShrink';

interface Column {
  src: string;
  alt: string;
  position: string;
  grayscale: boolean;
  className: string;
  index: number;
}

const COLUMNS: Column[] = [
  {
    src: '/social/jossue-accord-photo-together.jpg',
    alt: 'Jossue standing on a lowered white Honda Accord at dusk, overlooking a river and hills',
    position: '50% 60%',
    grayscale: true,
    className: 'hidden md:block md:w-1/3',
    index: 0,
  },
  {
    src: '/jossue/headshot.jpg',
    alt: 'Portrait of Jossue Sarango smiling in a dark suit and striped tie',
    position: '50% 25%',
    grayscale: false,
    className: 'w-full md:w-1/3',
    index: 1,
  },
  {
    src: '/jossue/taiwan-panelist.jpg',
    alt: 'Jossue speaking into a microphone at a podium during a panel in Taiwan',
    position: '50% 50%',
    grayscale: true,
    className: 'hidden md:block md:w-1/3',
    index: 2,
  },
];

const EASE = [0.4, 0, 0.2, 1] as const;

const SIZES = ['34vw', '34vw', '34vw'];

/** Full-viewport photo columns: center in color, sides grayscale, staggered reveal. */
export default function OverviewHero({ name, role }: { name: string; role: string }) {
  const reduce = useReducedMotion();
  const { enabled, stage, body, fade } = useHeroShrink();
  const [ready, setReady] = useState(false);
  const [afterIntro, setAfterIntro] = useState(false);

  // Hold the unroll until the typed intro ends (or is skipped); otherwise play right away.
  useEffect(() => {
    if (reduce || document.documentElement.dataset.intro !== 'play') {
      setReady(true);
      return;
    }
    const onDone = () => {
      setAfterIntro(true);
      setReady(true);
    };
    window.addEventListener(INTRO_DONE_EVENT, onDone, { once: true });
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, [reduce]);

  const duration = afterIntro ? 0.9 : 0.6;
  const stagger = afterIntro ? 0.12 : 0.06;
  const hidden = { clipPath: 'inset(0 0 100% 0)' };
  const shown = { clipPath: 'inset(0 0 0% 0)' };

  return (
    <section className="relative h-dvh min-h-[28rem] w-full">
      <motion.div
        className="absolute inset-x-0 top-0 flex h-full overflow-hidden bg-ink"
        style={enabled ? { height: stage } : undefined}
      >
        {COLUMNS.map((col, i) => (
          <motion.div
            key={col.src}
            className={`relative h-full overflow-hidden ${col.className}`}
            initial={reduce ? false : hidden}
            animate={ready || reduce ? shown : hidden}
            transition={{ duration, delay: col.index * stagger, ease: EASE }}
          >
            <motion.div
              className="relative h-full w-full"
              initial={reduce ? false : { scale: 1.06 }}
              animate={{ scale: ready || reduce ? 1 : 1.06 }}
              transition={{ duration, delay: col.index * stagger, ease: EASE }}
            >
              <Image
                src={col.src}
                alt={col.alt}
                fill
                priority={i === 1}
                sizes={`(min-width: 768px) ${SIZES[i]}, 100vw`}
                className={`object-cover ${col.grayscale ? 'grayscale' : ''}`}
                style={{ objectPosition: col.position }}
              />
            </motion.div>
          </motion.div>
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 to-transparent"
        />
      </motion.div>
      {/* Riding a transform (not the stage height) keeps the copy from registering as layout shift. */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={enabled ? { y: body, opacity: fade } : undefined}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/60 to-transparent"
        />

        <div className="pointer-events-auto absolute inset-x-0 bottom-0 flex flex-col items-center gap-6 px-5 pb-8 text-center text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
          <div>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">{name}</h1>
            <p className="mt-1 text-sm opacity-80">{role}</p>
          </div>
          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: window.innerHeight * 0.6,
                behavior: reduce ? 'auto' : 'smooth',
              });
            }}
            className="flex flex-col items-center gap-2 rounded text-xs opacity-80 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span>scroll</span>
            <motion.span
              aria-hidden="true"
              className="block h-6 w-px bg-white"
              animate={reduce ? undefined : { scaleY: [0.3, 1, 0.3], originY: 0 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
