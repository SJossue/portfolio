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
        title="Ask me anything"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.4-.7L3 21l1.9-5A8.4 8.4 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z" />
          <path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" />
        </svg>
      </button>
      {mounted && <ChatPanel id={PANEL_ID} open={open} onClose={close} />}
    </>
  );
}
