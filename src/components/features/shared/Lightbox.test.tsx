import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useLightboxStore } from '@/lib/lightbox-store';

import Lightbox from './Lightbox';

describe('Lightbox', () => {
  it('renders nothing while closed', () => {
    const { container } = render(<Lightbox />);
    expect(container).toBeEmptyDOMElement();
  });

  it('dims the page behind the open image with the backdrop class', () => {
    render(<Lightbox />);
    act(() => {
      useLightboxStore.getState().open([{ src: '/a.jpg', alt: 'A photo' }], 0);
    });
    const dialog = screen.getByRole('dialog', { name: 'A photo' });
    expect(dialog).toHaveClass('lightbox-backdrop');
    expect(dialog.className).not.toMatch(/bg-ink|bg-paper/);
  });
});
