'use client';

import Image from 'next/image';
import { useId, useState } from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
  /** CSS `aspect-ratio` value matching the images' own ratio. Defaults to 4:3. */
  aspectRatio?: string;
}

/** Draggable before/after comparison driven by a visually hidden native range input,
 *  so mouse, touch, and keyboard all work. */
export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  alt,
  aspectRatio = '4 / 3',
}: BeforeAfterSliderProps) {
  const [percent, setPercent] = useState(50);
  const id = useId();

  return (
    <div
      className="bg-ink/5 relative w-full select-none overflow-hidden rounded-xl border border-line focus-within:ring-2 focus-within:ring-accent"
      style={{ aspectRatio }}
    >
      <Image
        src={after}
        alt={`${alt} — ${afterLabel}`}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-contain"
        draggable={false}
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`${alt} — ${beforeLabel}`}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-contain"
          draggable={false}
        />
      </div>

      <span className="bg-paper/90 pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 font-mono text-xs text-ink">
        {beforeLabel}
      </span>
      <span className="bg-paper/90 pointer-events-none absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-xs text-ink">
        {afterLabel}
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper shadow"
        style={{ left: `${percent}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-md">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="8 7 3 12 8 17" />
            <polyline points="16 7 21 12 16 17" />
          </svg>
        </div>
      </div>

      <label htmlFor={id} className="sr-only">
        Drag to compare {beforeLabel.toLowerCase()} and {afterLabel.toLowerCase()} for {alt}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={percent}
        onChange={(e) => setPercent(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
