import type { Metadata } from 'next';

import { CancelPanel } from '@/components/features/schedule/CancelPanel';

export const metadata: Metadata = {
  title: 'Cancel booking',
  description: 'Cancel or manage your booking with Jossue Sarango.',
  robots: { index: false, follow: false },
};

export default async function CancelBookingPage({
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
        <CancelPanel token={token ?? ''} />
      </div>
    </main>
  );
}
