'use client';

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface ResumePeelProps {
  /** The resume PDF, opened in the viewer and offered for download. */
  pdfUrl: string;
  /** A small image of the resume's top-left corner, shown under the folded corner. */
  peekSrc: string;
}

const EASE = [0.4, 0, 0.2, 1] as const;
const FOLD_BAND = 16;

/**
 * A page-corner peel in the top-right of the page with the resume peeking out from
 * behind it. Clicking peels the page away to reveal the resume in a viewer.
 */
export default function ResumePeel({ pdfUrl, peekSrc }: ResumePeelProps) {
  const reduce = useReducedMotion();
  const cornerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // How far the fold has travelled along the top and right edges, in px.
  const reach = useMotionValue(0);
  const revealed = useTransform(
    reach,
    (d) => `polygon(100% 0, calc(100% - ${d}px) 0, 100% ${d}px)`,
  );
  const shade = useTransform(
    reach,
    (d) =>
      `polygon(calc(100% - ${d}px) 0, 100% ${d}px, 100% ${Math.max(d - FOLD_BAND, 0)}px, calc(100% - ${Math.max(d - FOLD_BAND, 0)}px) 0)`,
  );

  const fullReach = () => Math.hypot(window.innerWidth, window.innerHeight) * 1.2;

  const openViewer = () => {
    const start = cornerRef.current?.offsetWidth ?? 80;
    reach.set(start);
    setOpen(true);
    if (reduce) {
      reach.set(fullReach());
      return;
    }
    animate(reach, fullReach(), { duration: 0.85, ease: EASE });
  };

  const closeViewer = useCallback(() => {
    const finish = () => {
      setOpen(false);
      cornerRef.current?.focus();
    };
    if (reduce) {
      finish();
      return;
    }
    const start = cornerRef.current?.offsetWidth ?? 80;
    animate(reach, start, { duration: 0.6, ease: EASE }).then(finish);
  }, [reach, reduce]);

  // While open: lock page scroll, move focus in, close on Escape, and keep Tab inside.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeViewer();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, closeViewer]);

  const toolLink =
    'rounded px-3 py-1.5 text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

  return (
    <>
      <button
        ref={cornerRef}
        type="button"
        onClick={openViewer}
        aria-haspopup="dialog"
        aria-label="Open my resume"
        title="my resume"
        className="group absolute right-0 top-0 z-[45] h-[4.5rem] w-[4.5rem] cursor-pointer transition-[width,height] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:h-28 hover:w-28 focus-visible:h-28 focus-visible:w-28 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent sm:h-24 sm:w-24 sm:hover:h-36 sm:hover:w-36 sm:focus-visible:h-36 sm:focus-visible:w-36"
      >
        {/* The resume, visible where the page corner has been lifted away. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-white [clip-path:polygon(0_0,100%_0,100%_100%)]"
        >
          <Image src={peekSrc} alt="" fill sizes="160px" className="object-cover object-left-top" />
        </span>
        {/* The lifted corner, folded back across the diagonal. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 drop-shadow-[-2px_3px_5px_rgba(0,0,0,0.22)]"
        >
          <span className="absolute inset-0 bg-[linear-gradient(135deg,#d8d6d0_0%,#f3f2ee_55%,#ffffff_100%)] [clip-path:polygon(0_0,0_100%,100%_100%)]" />
        </span>
      </button>

      {open
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Resume"
              className="fixed inset-0 z-[200]"
            >
              <motion.div
                style={{ clipPath: revealed, WebkitClipPath: revealed }}
                className="absolute inset-0 flex flex-col bg-[#f2f1ee]"
              >
                <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-2 sm:px-8">
                  <p className="text-sm font-medium">resume</p>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <a href={pdfUrl} download className={toolLink}>
                      download pdf
                    </a>
                    <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={toolLink}>
                      open in new tab ↗
                    </a>
                    <button ref={closeRef} type="button" onClick={closeViewer} className={toolLink}>
                      close ✕
                    </button>
                  </div>
                </div>
                <div className="min-h-0 flex-1 px-0 py-0 sm:px-8 sm:py-6">
                  <object
                    data={`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
                    type="application/pdf"
                    aria-label="Resume PDF"
                    className="mx-auto h-full w-full max-w-4xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)]"
                  >
                    <p className="p-8 text-center text-sm">
                      Your browser can&apos;t show the PDF here.{' '}
                      <a href={pdfUrl} download className="underline underline-offset-4">
                        Download the resume
                      </a>
                      .
                    </p>
                  </object>
                </div>
              </motion.div>
              <motion.div
                aria-hidden="true"
                style={{ clipPath: shade, WebkitClipPath: shade }}
                className="pointer-events-none absolute inset-0 bg-black/15"
              />
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
