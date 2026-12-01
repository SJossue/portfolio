import { render, screen } from '@testing-library/react';

import { aboutData } from '@/content/about';

import { splitBio } from './bio';
import MePage from './MePage';

describe('MePage', () => {
  beforeAll(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  it('renders the name and role', () => {
    render(<MePage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText(new RegExp(aboutData.name))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(aboutData.roleTitle))).toBeInTheDocument();
  });

  it('links to contact destinations, the resume, and booking', () => {
    render(<MePage />);
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/SJossue',
    );
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute(
      'href',
      '/resume/Sarango_Jossue_Resume.pdf',
    );
    expect(screen.getByRole('link', { name: /book a chat/i })).toHaveAttribute('href', '/book');
  });

  it('opens photos in the lightbox via accessible buttons', () => {
    render(<MePage />);
    expect(screen.getAllByRole('button', { name: /larger/i }).length).toBeGreaterThan(6);
  });
});

describe('splitBio', () => {
  it('keeps the bio wording intact', () => {
    expect(splitBio(aboutData.bio).join(' ')).toBe(aboutData.bio);
  });
});
