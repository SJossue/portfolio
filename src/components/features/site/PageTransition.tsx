'use client';

import { motion, useReducedMotion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useState } from 'react';

const PHRASES: Record<string, string> = {
  '/': 'jossue sarango',
  '/projects': 'things i’ve built',
  '/experience': 'where i’ve worked',
  '/education': 'where i study',
  '/me': 'a bit about me',
};

const TYPE_MS = 32;
const HOLD_MS = 160;

// The first page of a visit never shows the interstitial (the overview has its own
// intro); only later tab-to-tab navigations do. Module scope survives template remounts.
let hasNavigated = false;

/** Typed line shown on white, then fading away to reveal the page beneath it. */
function Interstitial({ phrase }: { phrase: string }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (count < phrase.length) {
      const t = setTimeout(() => setCount((c) => c + 1), TYPE_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone(true), HOLD_MS);
    return () => clearTimeout(t);
  }, [count, phrase]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center bg-paper text-lg"
    >
      <span>
        {phrase.slice(0, count)}
        <span className="ml-0.5 inline-block w-px animate-pulse bg-current align-middle">
          &nbsp;
        </span>
      </span>
    </motion.div>
  );
}

function Transition({ pathname, children }: { pathname: string; children: ReactNode }) {
  const phrase = PHRASES[pathname];
  const [playInterstitial] = useState(() => hasNavigated && phrase !== undefined);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {playInterstitial && phrase ? <Interstitial phrase={phrase} /> : null}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1],
          delay: playInterstitial && phrase ? phrase.length * (TYPE_MS / 1000) + 0.1 : 0,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}

/**
 * Wraps every route: tab-to-tab navigations get the typed interstitial, then a soft rise.
 * Keyed by pathname so each navigation starts fresh even when the template instance is
 * reused (for example between a tab and one of its child routes).
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();

  if (reduce) return <>{children}</>;

  return (
    <Transition key={pathname} pathname={pathname}>
      {children}
    </Transition>
  );
}
