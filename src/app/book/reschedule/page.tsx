import type { Metadata } from 'next';

import { ReschedulePanel } from '@/components/features/schedule/ReschedulePanel';

export const metadata: Metadata = {
  title: 'Reschedule booking',
  description: 'Move your booking with Jossue Sarango to a new time.',
  robots: { index: false, follow: false },
};

export default async function ReschedulePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-start justify-center bg-paper px-5 pb-16 pt-28 text-ink"
    >
      <div className="w-full">
        <ReschedulePanel token={token ?? ''} />
      </div>
    </main>
  );
}
