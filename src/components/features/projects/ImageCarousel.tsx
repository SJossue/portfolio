'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import type { LightboxImage } from '@/lib/lightbox-store';

interface Slide {
  src: string;
  alt: string;
  caption: string;
}

/** Scroll-snap gallery with previous/next buttons; slides open the shared lightbox. */
export function ImageCarousel({
  slides,
  lightbox,
  startIndex,
}: {
  slides: Slide[];
  /** The page-wide lightbox set, so zooming can continue past the carousel. */
  lightbox: LightboxImage[];
  /** Index of the first slide inside `lightbox`. */
  startIndex: number;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const go = (delta: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.min(slides.length - 1, Math.max(0, current + delta));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    setCurrent(next);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Gallery">
      <ul
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setCurrent(Math.round(el.scrollLeft / Math.max(el.clientWidth, 1)));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <li
            key={slide.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="w-full shrink-0 snap-center"
          >
            <LightboxTrigger
              images={lightbox}
              index={startIndex + i}
              className="bg-ink/5 relative block aspect-[16/8] w-full cursor-zoom-in"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1024px) 800px, 92vw"
                className="object-contain"
              />
            </LightboxTrigger>
            <p className="mt-2 text-center font-mono text-xs text-muted">{slide.caption}</p>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-4 font-mono text-xs text-muted">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={current === 0}
          aria-label="Previous image"
          className="rounded px-2 py-1 transition-colors hover:text-ink disabled:opacity-30"
        >
          &larr;
        </button>
        <span aria-live="polite">
          {current + 1} / {slides.length}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={current === slides.length - 1}
          aria-label="Next image"
          className="rounded px-2 py-1 transition-colors hover:text-ink disabled:opacity-30"
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}
