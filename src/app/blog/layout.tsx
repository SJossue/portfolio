import 'highlight.js/styles/github.css';

import type { ReactNode } from 'react';

/** Shared blog chrome. The highlight.js theme is imported here so it only loads
 *  for blog routes. */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-paper text-ink">{children}</div>;
}
