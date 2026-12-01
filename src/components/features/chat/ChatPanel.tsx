'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';

import { renderChatMarkdown } from '@/components/features/chat/chat-markdown';

interface ChatPanelProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

const MAX_INPUT_CHARS = 500;

const SUGGESTIONS = ['what is Tyler?', 'tell me about SHPE', "what's your Eaton co-op?"];

interface UIPart {
  type: string;
  text?: string;
}

function extractText(parts: UIPart[] | undefined): string {
  if (!parts) return '';
  return parts
    .filter((p) => p.type === 'text' && typeof p.text === 'string')
    .map((p) => p.text ?? '')
    .join('');
}

function friendlyMessage(message: string): string {
  if (message.includes('429') || /rate limit/i.test(message))
    return 'Rate limit reached. Give it a minute.';
  if (message.includes('503') || /unavailable/i.test(message))
    return 'Chat is temporarily unavailable.';
  return 'Something went wrong. Try again.';
}

export default function ChatPanel({ id, open, onClose }: ChatPanelProps) {
  const reduce = useReducedMotion();
  const transport = useMemo(() => new DefaultChatTransport({ api: '/api/chat' }), []);
  const { messages, sendMessage, status, error, stop, clearError } = useChat({
    transport,
    experimental_throttle: 50,
  });

  const [input, setInput] = useState('');
  const [available, setAvailable] = useState<boolean | null>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Availability is only checked once the panel is first opened.
  useEffect(() => {
    if (!open || available !== null) return;
    let cancelled = false;
    fetch('/api/chat', { method: 'GET' })
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setAvailable(Boolean(d?.available));
      })
      .catch(() => {
        if (!cancelled) setAvailable(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, available]);

  // Move focus into the panel on open. On touch devices focus the panel itself
  // so the on-screen keyboard doesn't cover the conversation.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches;
      (coarse ? panelRef.current : inputRef.current)?.focus();
    }, 0);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, status]);

  const busy = status === 'submitted' || status === 'streaming';
  const hasMessages = messages.length > 0;
  const disabled = available === false || busy;

  const send = async (text: string) => {
    if (!text || busy || available === false) return;
    if (error) clearError();
    try {
      await sendMessage({ text });
    } catch {
      // useChat surfaces the failure through `error`.
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    void send(text);
  };

  const errorText = error ? friendlyMessage(error.message ?? '') : null;
  const placeholder =
    available === false
      ? 'Chat unavailable right now'
      : hasMessages
        ? 'Keep asking…'
        : 'Ask about Jossue…';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="chat-panel"
          ref={panelRef}
          id={id}
          role="dialog"
          aria-label="Chat with Jossue's assistant"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              onClose();
            }
          }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: reduce ? 0.1 : 0.18, ease: 'easeOut' }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex max-h-[min(34rem,calc(100dvh-1.5rem))] flex-col rounded-2xl border border-line bg-paper text-ink shadow-lg focus:outline-none sm:inset-x-auto sm:bottom-[max(4.5rem,calc(env(safe-area-inset-bottom)+3.5rem))] sm:right-[max(1rem,env(safe-area-inset-right))] sm:w-[380px]"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <span className="font-mono text-xs lowercase tracking-wide text-muted">
              ask about jossue
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              className="-mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>

          <div
            ref={threadRef}
            aria-live="polite"
            aria-atomic="false"
            className="min-h-[7rem] flex-1 overflow-y-auto px-4 py-3 text-sm leading-relaxed"
          >
            {!hasMessages && (
              <div>
                <p className="text-muted">
                  Quick questions about my work, projects, or background.
                </p>
                {available !== false && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void send(s)}
                        disabled={busy}
                        className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            {messages.map((m) => {
              const text = extractText(m.parts as UIPart[] | undefined);
              const isUser = m.role === 'user';
              return (
                <div key={m.id} className={`mb-2 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap break-words rounded-xl px-3 py-1.5 ${
                      isUser ? 'bg-ink/5 border border-line' : ''
                    }`}
                  >
                    {text ? (
                      isUser ? (
                        text
                      ) : (
                        renderChatMarkdown(text)
                      )
                    ) : !isUser && busy ? (
                      <span className="text-muted">thinking…</span>
                    ) : null}
                  </div>
                </div>
              );
            })}
            {status === 'submitted' && <p className="text-muted">thinking…</p>}
          </div>

          {(errorText || available === false) && (
            <p role="status" className="px-4 pb-1 font-mono text-xs text-muted">
              {errorText ?? 'Answers return when chat is back online.'}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_INPUT_CHARS))}
              maxLength={MAX_INPUT_CHARS}
              placeholder={placeholder}
              disabled={disabled}
              aria-label="Message Jossue's assistant"
              className="min-w-0 flex-1 rounded-full border border-line bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent disabled:opacity-50"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => stop()}
                aria-label="Stop response"
                className="inline-flex h-9 shrink-0 items-center rounded-full border border-line px-3 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
              >
                stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() || disabled}
                aria-label="Send message"
                className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 font-mono text-xs text-paper transition-opacity hover:opacity-85 disabled:opacity-40"
              >
                send
              </button>
            )}
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
