import { fireEvent, render, screen } from '@testing-library/react';

import ResumePeel from './ResumePeel';

beforeAll(() => {
  // Reduced motion makes the peel instant, so the test does not wait on animation frames.
  vi.stubGlobal(
    'matchMedia',
    (query: string) =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  );
});

const renderPeel = () => render(<ResumePeel pdfUrl="/r.pdf" peekSrc="/peek.webp" />);

describe('ResumePeel', () => {
  it('offers a labelled corner button that opens a dialog popup', () => {
    renderPeel();
    const button = screen.getByRole('button', { name: 'Open my resume' });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('reveals the resume with download and open links when clicked', () => {
    renderPeel();
    fireEvent.click(screen.getByRole('button', { name: 'Open my resume' }));
    expect(screen.getByRole('dialog', { name: 'Resume' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'download pdf' })).toHaveAttribute('href', '/r.pdf');
    expect(screen.getByRole('link', { name: /open in new tab/ })).toHaveAttribute('href', '/r.pdf');
  });

  it('moves focus to the close button and closes on Escape, returning focus to the corner', () => {
    renderPeel();
    const corner = screen.getByRole('button', { name: 'Open my resume' });
    fireEvent.click(corner);
    expect(screen.getByRole('button', { name: /close/ })).toHaveFocus();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(corner).toHaveFocus();
  });

  it('closes from the close button and unlocks page scroll', () => {
    renderPeel();
    fireEvent.click(screen.getByRole('button', { name: 'Open my resume' }));
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(screen.getByRole('button', { name: /close/ }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).not.toBe('hidden');
  });
});
