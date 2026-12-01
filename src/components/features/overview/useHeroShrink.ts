'use client';

import { type MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

/** Fraction of the viewport the photo band shrinks to as the visitor scrolls. */
export const SHRINK_TO = 0.6;
/** Scroll distance (in viewport heights) over which the shrink plays out. */
const RANGE = 0.45;

interface HeroShrink {
  /** False until measured, and for reduced motion: render the static, full-height hero. */
  enabled: boolean;
  /** Height in px of the photo stage. */
  stage: MotionValue<number>;
  /** Upward translate in px for everything below the hero. */
  body: MotionValue<number>;
  /** Opacity of the hero copy: it fades out early so it never collides with the nav. */
  fade: MotionValue<number>;
  /** How far the body is pulled up in total, to cancel the blank gap at the page end. */
  pull: number;
}

/**
 * Scroll-linked hero: the photo band shrinks from full height to SHRINK_TO of the
 * viewport, so the object-cover photos re-crop to show more of each scene while the
 * copy below rises to meet them. Only the out-of-flow stage height and a transform
 * change, so nothing in the layout shifts.
 */
export function useHeroShrink(): HeroShrink {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(0);

  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const h = Math.max(vh, 1);
  const stage = useTransform(scrollY, [0, h * RANGE], [h, h * SHRINK_TO], { clamp: true });
  const body = useTransform(scrollY, [0, h * RANGE], [0, -h * (1 - SHRINK_TO)], { clamp: true });

  const fade = useTransform(scrollY, [0, h * 0.2], [1, 0], { clamp: true });

  return { enabled: vh > 0 && !reduce, stage, body, fade, pull: vh * (1 - SHRINK_TO) };
}
