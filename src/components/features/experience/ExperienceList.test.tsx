import { render, screen } from '@testing-library/react';

import { experienceData } from '@/content/experience';

import ExperienceList from './ExperienceList';

describe('ExperienceList', () => {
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

  it('renders every entry role and company', () => {
    render(<ExperienceList />);
    for (const e of experienceData) {
      expect(screen.getAllByText(e.role).length).toBeGreaterThan(0);
      expect(screen.getAllByText(e.company).length).toBeGreaterThan(0);
    }
  });

  it('renders both bands', () => {
    render(<ExperienceList />);
    expect(screen.getByRole('heading', { name: 'work' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'leadership' })).toBeInTheDocument();
  });

  it('labels the Eaton co-op as upcoming', () => {
    render(<ExperienceList />);
    expect(screen.getByText('upcoming')).toBeInTheDocument();
  });
});
