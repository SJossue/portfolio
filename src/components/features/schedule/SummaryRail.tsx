'use client';

import type { MeetingType } from '@/lib/scheduling/types';
import { siteConfig } from '@/lib/site';

import { CalendarIcon, ClockIcon } from './icons';

interface EventDetailsProps {
  meetingType: MeetingType | null;
  dayLabel: string | null;
  timeLabel: string | null;
}

/** The left "what you're booking" panel — host, meeting, duration, and the
 *  chosen date/time once selected. Mirrors the familiar Calendly event rail. */
export function SummaryRail({ meetingType, dayLabel, timeLabel }: EventDetailsProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span
          className="bg-accent/10 flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold text-accent"
          aria-hidden
        >
          JS
        </span>
        <div>
          <div className="text-sm text-muted">{siteConfig.author}</div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-ink">{meetingType?.name ?? 'Book a call'}</h2>
        {meetingType ? (
          <div className="mt-2 flex items-center gap-2 text-sm text-muted">
            <ClockIcon className="h-4 w-4 text-muted" />
            {meetingType.durationMin} min
          </div>
        ) : null}
      </div>

      {meetingType?.description ? (
        <p className="text-sm leading-relaxed text-muted">{meetingType.description}</p>
      ) : null}

      {dayLabel && timeLabel ? (
        <div className="border-accent/30 bg-accent/[0.06] flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm text-ink">
          <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <span>
            {timeLabel}
            <br />
            {dayLabel}
          </span>
        </div>
      ) : null}
    </div>
  );
}
