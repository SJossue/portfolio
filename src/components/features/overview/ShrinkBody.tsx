'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { useHeroShrink } from './useHeroShrink';

/** Lifts the overview copy up in step with the shrinking hero photos. */
export default function ShrinkBody({ children }: { children: ReactNode }) {
  const { enabled, body, pull } = useHeroShrink();
  return (
    <motion.div style={enabled ? { y: body, marginBottom: -pull } : undefined}>
      {children}
    </motion.div>
  );
}
