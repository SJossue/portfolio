'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

// Importing through one shared loader lets hover/focus intent warm the same
// chunk that `dynamic` resolves on first open, so nothing chat-related is in
// the initial bundle.
const loadPanel = () => import('@/components/features/chat/ChatPanel');
const ChatPanel = dynamic(loadPanel, { ssr: false });

const PANEL_ID = 'site-chat-panel';

function isHidden(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname === '/book' || pathname.startsWith('/book/') || pathname.startsWith('/ivp-committee')
  );
}

export default function ChatLauncher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const preload = useCallback(() => {
    void loadPanel();
  }, []);

  const toggle = () => {
    setMounted(true);
    setOpen((o) => !o);
  };

  const close = useCallback(() => setOpen(false), []);

  // Return focus to the launcher after the panel closes.
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  if (isHidden(pathname)) return null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        onPointerEnter={preload}
        onFocus={preload}
        aria-label="Ask Jossue's assistant"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 inline-flex h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 font-mono text-xs lowercase tracking-wide text-ink shadow-sm transition-colors hover:border-accent hover:text-accent"
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        ask
      </button>
      {mounted && <ChatPanel id={PANEL_ID} open={open} onClose={close} />}
    </>
  );
}
