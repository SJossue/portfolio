import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import FooterGallery from './FooterGallery';

const pathname = vi.hoisted(() => ({ value: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.value }));

describe('FooterGallery', () => {
  it('renders the photo wall on the overview', () => {
    pathname.value = '/';
    render(<FooterGallery />);
    expect(screen.getByRole('region', { name: 'Photo gallery' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /view .* larger/i })).toHaveLength(24);
  });

  it('renders nothing on other routes', () => {
    pathname.value = '/projects';
    const { container } = render(<FooterGallery />);
    expect(container).toBeEmptyDOMElement();
  });
});
