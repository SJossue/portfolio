import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import PageTransition from './PageTransition';

const pathname = vi.hoisted(() => ({ value: '/projects' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.value }));

describe('PageTransition', () => {
  it('renders children on a tab route', () => {
    pathname.value = '/projects';
    render(<PageTransition>content</PageTransition>);
    expect(screen.getByText('content')).toBeInTheDocument();
  });

  it('does not throw when moving to a route with no interstitial phrase', () => {
    pathname.value = '/projects';
    const { rerender } = render(<PageTransition>first</PageTransition>);
    pathname.value = '/projects/tyler';
    expect(() => rerender(<PageTransition>second</PageTransition>)).not.toThrow();
    expect(screen.getByText('second')).toBeInTheDocument();
  });
});
