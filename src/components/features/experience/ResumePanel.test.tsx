import { render, screen } from '@testing-library/react';

import { ResumeCard, ResumeViewer } from './ResumePanel';

const props = { pdfUrl: '/r.pdf', imageSrc: '/r.webp' };

describe('ResumePanel', () => {
  it('shows the resume as an image that opens the PDF viewer when clicked', () => {
    render(<ResumeViewer {...props} />);
    const sheet = screen.getByRole('link', { name: /open my resume as a pdf/i });
    expect(sheet).toHaveAttribute('href', '/r.pdf');
    expect(sheet).toHaveAttribute('target', '_blank');
    expect(sheet.querySelector('img')).not.toBeNull();
    expect(screen.getByAltText(/one-page resume/i)).toBeInTheDocument();
  });

  it('offers download and open links beside the sheet', () => {
    render(<ResumeViewer {...props} />);
    expect(screen.getByRole('link', { name: 'download pdf' })).toHaveAttribute('href', '/r.pdf');
    expect(screen.getByRole('link', { name: /open in new tab/ })).toHaveAttribute('href', '/r.pdf');
  });

  it('no longer embeds the browser PDF viewer in the page', () => {
    const { container } = render(<ResumeViewer {...props} />);
    expect(container.querySelector('object, iframe, embed')).toBeNull();
  });

  it('uses the same clickable sheet on small screens', () => {
    render(<ResumeCard {...props} />);
    expect(screen.getByRole('link', { name: /open my resume as a pdf/i })).toHaveAttribute(
      'href',
      '/r.pdf',
    );
    expect(screen.getByRole('link', { name: 'download pdf' })).toHaveAttribute('href', '/r.pdf');
  });
});
