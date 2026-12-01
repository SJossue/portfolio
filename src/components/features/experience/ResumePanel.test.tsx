import { render, screen } from '@testing-library/react';

import { ResumeCard, ResumeViewer } from './ResumePanel';

describe('ResumePanel', () => {
  it('embeds the PDF with download and open links', () => {
    render(<ResumeViewer pdfUrl="/r.pdf" />);
    expect(screen.getByRole('link', { name: 'download pdf' })).toHaveAttribute('href', '/r.pdf');
    expect(screen.getByRole('link', { name: /open in new tab/ })).toHaveAttribute('href', '/r.pdf');
    expect(document.querySelector('object[type="application/pdf"]')).not.toBeNull();
  });

  it('offers a compact card with the same links on small screens', () => {
    render(<ResumeCard pdfUrl="/r.pdf" />);
    expect(screen.getByRole('link', { name: 'download pdf' })).toHaveAttribute('href', '/r.pdf');
    expect(document.querySelector('object')).toBeNull();
  });
});
