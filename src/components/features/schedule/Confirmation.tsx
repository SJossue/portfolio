'use client';

import { addMinutes } from 'date-fns';
import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { Button } from '@/components/ui/FormControls';
import { buildIcs } from '@/lib/scheduling/ics';
import type { MeetingType } from '@/lib/scheduling/types';
import { siteConfig } from '@/lib/site';

import { longDayLabel, timeLabel } from './format';
import { CalendarIcon, CheckIcon, ClockIcon, VideoIcon } from './icons';

interface ConfirmationProps {
  meetingType: MeetingType;
  startUtc: string;
  timezone: string;
  videoUrl?: string | null;
  onReset: () => void;
}

export function Confirmation({
  meetingType,
  startUtc,
  timezone,
  videoUrl,
  onReset,
}: ConfirmationProps) {
  const reduce = useReducedMotion();
  const start = new Date(startUtc);
  const end = addMinutes(start, meetingType.durationMin);

  function addToCalendar() {
    const ics = buildIcs({
      uid: `${start.getTime()}@jossue.dev`,
      start,
      end,
      summary: `${meetingType.name} with ${siteConfig.author}`,
      description: 'Booked via jossue.dev',
      organizerEmail: 'hi@jossue.dev',
      attendeeEmail: 'hi@jossue.dev',
    });
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'invite.ics';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-2 py-8 text-center">
      <motion.span
        className="bg-accent/10 flex h-14 w-14 items-center justify-center rounded-full text-accent"
        initial={reduce ? false : { scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <CheckIcon className="h-7 w-7" />
      </motion.span>

      <h2 className="mt-5 text-2xl font-semibold text-ink">You&apos;re booked</h2>
      <p className="mt-2 text-sm text-muted">
        A confirmation and calendar invite are on the way to your inbox.
      </p>

      <div className="bg-ink/[0.03] mt-6 w-full space-y-3 rounded-xl border border-line p-5 text-left text-sm">
        <div className="font-medium text-ink">{meetingType.name}</div>
        <div className="text-ink/80 flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-muted" />
          {longDayLabel(startUtc, timezone)}
        </div>
        <div className="text-ink/80 flex items-center gap-2">
          <ClockIcon className="h-4 w-4 text-muted" />
          {timeLabel(startUtc, timezone)} · {meetingType.durationMin} min
        </div>
        {videoUrl ? (
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 break-all text-accent transition-colors hover:text-ink"
          >
            <VideoIcon className="h-4 w-4 shrink-0 text-accent" />
            Join the Zoom call
          </a>
        ) : null}
      </div>

      <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button onClick={addToCalendar}>Add to calendar</Button>
        <Button variant="secondary" onClick={onReset}>
          Book another time
        </Button>
      </div>

      <Link href="/" className="hover:text-ink/80 mt-6 text-sm text-muted transition-colors">
        Back to jossue.dev
      </Link>
    </div>
  );
}
