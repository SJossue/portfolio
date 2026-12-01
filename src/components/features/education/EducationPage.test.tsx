import { render, screen } from '@testing-library/react';

import EducationPage from '@/components/features/education/EducationPage';
import { educationData } from '@/content/education';
import { hackathons } from '@/content/hackathons';
import { researchData } from '@/content/research';

vi.mock('next-mdx-remote/rsc', () => ({ MDXRemote: () => <div data-testid="mdx" /> }));

describe('EducationPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    render(
      <EducationPage education={educationData} research={researchData} hackathons={hackathons} />,
    );
  });

  it('renders school and degree', () => {
    expect(
      screen.getByRole('heading', { level: 1, name: educationData.school }),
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
