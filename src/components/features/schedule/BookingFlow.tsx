'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

import { meetingTypeById } from '@/content/scheduling';
import type { Slot } from '@/lib/scheduling/types';

import { BookingForm } from './BookingForm';
import { Confirmation } from './Confirmation';
import { groupByDay, longDayLabel, timeLabel } from './format';
import { GlobeIcon } from './icons';
import { MeetingTypePicker } from './MeetingTypePicker';
import { MonthCalendar } from './MonthCalendar';
import { SlotList } from './SlotList';
import { SummaryRail } from './SummaryRail';
import { useBooking } from './store';
import { detectTimezone, offsetLabel, timezoneOptions } from './timezone';

function prettyTz(tz: string) {
  return tz.replace(/_/g, ' ');
}

const eyebrow = 'font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted';

/**
 * The scheduler on paper: a summary rail beside the active step (type ·
 * calendar/slots · form · confirmation), with what to expect underneath. The
 * booking store, availability fetching, and every step component are shared
 * with the previous layout, so the flow and its logic are untouched.
 */
export default function BookingFlow() {
  const {
    step,
    meetingTypeId,
    dayKey,
    slotUtc,
    timezone,
    setTimezone,
    selectType,
    selectDay,
    selectSlot,
    goTo,
    complete,
    reset,
  } = useBooking();

  const [detected, setDetected] = useState('UTC');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const tz = detectTimezone();
    setDetected(tz);
    setTimezone(tz);
  }, [setTimezone]);

  const fetchAvailability = useCallback(async (typeId: string) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setLoading(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/schedule/availability?type=${encodeURIComponent(typeId)}`, {
        signal: ctrl.signal,
      });
      const data = (await res.json()) as { slots?: Slot[] };
      setSlots(res.ok ? (data.slots ?? []) : []);
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setSlots([]);
    } finally {
      if (!ctrl.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (meetingTypeId) void fetchAvailability(meetingTypeId);
  }, [meetingTypeId, fetchAvailability]);

  const selectedType = meetingTypeId ? meetingTypeById(meetingTypeId) : undefined;
  const byDay = useMemo(() => groupByDay(slots, timezone), [slots, timezone]);
  const availableDayKeys = useMemo(() => new Set(byDay.keys()), [byDay]);
  const daySlots = dayKey ? (byDay.get(dayKey) ?? []) : [];

  const dayHeading = dayKey
    ? new Date(`${dayKey}T12:00:00`).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })
    : null;
  const railDayLabel = slotUtc ? longDayLabel(slotUtc, timezone) : null;
  const railTimeLabel = slotUtc ? timeLabel(slotUtc, timezone) : null;

  function handleSlotTaken() {
    setNotice('Sorry — that time was just booked. Please pick another.');
    if (meetingTypeId) void fetchAvailability(meetingTypeId);
    goTo('schedule');
  }

  function back() {
    if (step === 'schedule') reset();
    else if (step === 'details') goTo('schedule');
  }

  const timezoneSelect = (
    <label className="mt-5 flex items-center gap-2 text-sm text-muted">
      <GlobeIcon className="h-4 w-4 text-muted" />
      <span className="sr-only">Timezone</span>
      <select
        value={timezone}
        onChange={(e) => setTimezone(e.target.value)}
        className="max-w-full rounded-md border border-line bg-paper py-1 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {timezoneOptions(detected).map((tz) => (
          <option key={tz} value={tz}>
            {prettyTz(tz)} ({offsetLabel(tz)})
          </option>
        ))}
      </select>
    </label>
  );

  const left = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span aria-hidden>&larr;</span> Home
        </Link>
        {step === 'schedule' || step === 'details' ? (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-2 self-start font-mono text-xs text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span aria-hidden>&larr;</span>{' '}
            {step === 'details' ? 'Change time' : 'Change call type'}
          </button>
        ) : null}
      </div>

      <SummaryRail
        meetingType={selectedType ?? null}
        dayLabel={railDayLabel}
        timeLabel={railTimeLabel}
      />
    </div>
  );

  const center = (
    <div key={step}>
      <div>
        {step === 'type' && (
          <div>
            <p className={eyebrow}>Book a call</p>
            <h1 className="mb-6 mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Pick what works
            </h1>
            <MeetingTypePicker onSelect={selectType} />
          </div>
        )}

        {step === 'schedule' && (
          <div>
            <p className={eyebrow}>Step 2 of 3</p>
            <h1 className="mb-5 mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Select a date &amp; time
            </h1>
            {notice ? (
              <p
                role="status"
                className="border-accent/30 bg-accent/10 mb-4 rounded-lg border px-3 py-2 text-sm text-ink"
              >
                {notice}
              </p>
            ) : null}
            <div className={dayKey ? 'grid gap-6 sm:grid-cols-[minmax(0,1fr)_200px]' : ''}>
              <div>
                <MonthCalendar
                  availableDayKeys={availableDayKeys}
                  selectedKey={dayKey}
                  loading={loading}
                  onSelectDay={selectDay}
                />
                {timezoneSelect}
              </div>
              {dayKey ? (
                <div className="min-w-0">
                  <div className="mb-3 text-sm font-medium text-ink">{dayHeading}</div>
                  <SlotList
                    slots={daySlots}
                    timezone={timezone}
                    selectedUtc={slotUtc}
                    onSelect={selectSlot}
                  />
                </div>
              ) : null}
            </div>
          </div>
        )}

        {step === 'details' && selectedType && slotUtc && (
          <div>
            <p className={eyebrow}>Step 3 of 3</p>
            <h1 className="mb-5 mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Your details
            </h1>
            <BookingForm
              meetingTypeId={selectedType.id}
              startUtc={slotUtc}
              timezone={timezone}
              onConfirmed={(url) => {
                setVideoUrl(url ?? null);
                complete();
              }}
              onSlotTaken={handleSlotTaken}
            />
          </div>
        )}

        {step === 'done' && selectedType && slotUtc && (
          <Confirmation
            meetingType={selectedType}
            startUtc={slotUtc}
            timezone={timezone}
            videoUrl={videoUrl}
            onReset={() => {
              setSlots([]);
              setVideoUrl(null);
              reset();
            }}
          />
        )}
      </div>
    </div>
  );

  const steps: [string, string][] = [
    ['Pick a call type', 'Intro, project deep-dive, or mentoring.'],
    ['Choose a time', 'Live availability in your own timezone.'],
    ['Confirm', 'Instant calendar invite with a video link.'],
  ];
  const expect = [
    'Google Meet video call — link in your invite',
    'Reschedule or cancel anytime from the email',
    'No account, no back-and-forth',
  ];
  const right = (
    <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
      <section aria-labelledby="book-how">
        <h2 id="book-how" className={`${eyebrow} mb-3`}>
          How it works
        </h2>
        <ol className="space-y-3">
          {steps.map(([title, body], i) => (
            <li key={title} className="flex gap-3">
              <span className="border-accent/40 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold text-accent">
                {i + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="block text-xs text-muted">{body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="book-expect">
        <h2 id="book-expect" className={`${eyebrow} mb-3`}>
          What to expect
        </h2>
        <ul className="space-y-2">
          {expect.map((line) => (
            <li key={line} className="text-ink/80 flex items-start gap-2 text-sm">
              <span
                aria-hidden
                className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
              />
              {line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );

  return (
    <main id="main-content" className="min-h-dvh bg-paper px-5 pb-24 pt-24 text-ink sm:pt-28">
      <a
        href="#book-main"
        className="sr-only fixed left-4 top-4 z-[100] rounded bg-ink px-4 py-2 font-mono text-sm text-paper focus:not-sr-only"
      >
        Skip to booking
      </a>
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
        <aside aria-label="Booking summary">{left}</aside>
        <section id="book-main" tabIndex={-1} aria-label="Book a call" className="min-w-0">
          {center}
          <div className="mt-12">{right}</div>
        </section>
      </div>
    </main>
  );
}
