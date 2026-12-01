'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

export const INTRO_DONE_EVENT = 'intro-done';

const TYPE_MS = 35;
const START_MS = 200;
const HOLD_MS = 150;
const FADE_MS = 400;

function markSeen() {
  try {
    sessionStorage.setItem('intro-seen', '1');
  } catch {
    // storage unavailable (private mode); the intro may replay, which is harmless
  }
  document.documentElement.dataset.intro = 'seen';
}

/** Server-rendered paper screen that types the name once per session, then fades away. */
export default function IntroOverlay({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState('');
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro !== 'play' || reduce) {
      markSeen();
      setRemoved(true);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    let interval: ReturnType<typeof setInterval> | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      clearInterval(interval);
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      setFading(true);
      timers.push(
        setTimeout(() => {
          markSeen();
          setRemoved(true);
        }, FADE_MS),
      );
    };

    timers.push(
      setTimeout(() => {
        let n = 0;
        interval = setInterval(() => {
          n += 1;
          setTyped(text.slice(0, n));
          if (n >= text.length) {
            clearInterval(interval);
            timers.push(setTimeout(finish, HOLD_MS));
          }
        }, TYPE_MS);
      }, START_MS),
    );

    window.addEventListener('click', finish);
    window.addEventListener('keydown', finish);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
      window.removeEventListener('click', finish);
      window.removeEventListener('keydown', finish);
    };
  }, [reduce, text]);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-overlay fixed inset-0 z-50 flex items-center justify-center bg-paper text-2xl text-ink sm:text-3xl"
      style={{
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      <span className="whitespace-pre">{typed}</span>
      <motion.span
        className="ml-0.5 inline-block h-[1.1em] w-px bg-ink"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear', times: [0, 0.5, 1] }}
      />
    </div>
  );
}
