import { render, screen } from '@testing-library/react';

import ResearchPage from '@/components/features/research/ResearchPage';
import { educationData } from '@/content/education';
import { researchData } from '@/content/research';

vi.mock('next-mdx-remote/rsc', () => ({ MDXRemote: () => <div data-testid="mdx" /> }));

describe('ResearchPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    render(<ResearchPage education={educationData} research={researchData} />);
  });

  it('has a single research h1 and an education block with the school and degree', () => {
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Academic Research' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Education' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: educationData.school }),
    ).toBeInTheDocument();
    expect(screen.getByText(educationData.degree)).toBeInTheDocument();
  });

  it('lists honors and certifications', () => {
    for (const h of educationData.honors) expect(screen.getByText(h)).toBeInTheDocument();
  });

  it('renders each research title', () => {
    for (const r of researchData) {
      expect(screen.getByRole('heading', { name: r.title })).toBeInTheDocument();
    }
  });

  it('has the main landmark', () => {
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  });
});

describe('ResearchPage subheading', () => {
  it('frames the papers as curiosity followed to an answer', () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    render(<ResearchPage education={educationData} research={researchData} />);
    expect(
      screen.getByText('Questions I couldn’t leave alone, and what I found digging for the why.'),
    ).toBeInTheDocument();
  });
});
