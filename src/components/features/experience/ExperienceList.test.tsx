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
    expect(screen.getByRole('heading', { name: 'Roles' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Leadership' })).toBeInTheDocument();
  });

  it('labels the Eaton co-op as upcoming', () => {
    render(<ExperienceList />);
    expect(screen.getByText('upcoming')).toBeInTheDocument();
  });

  it('no longer shows the long description under each role', () => {
    const { container } = render(<ExperienceList />);
    for (const e of experienceData) {
      expect(container.textContent).not.toContain(e.description);
    }
  });

  it('shows up to three photos in a row under a role that has them', () => {
    render(<ExperienceList />);
    const hfr = experienceData.find((e) => e.id === 'hfr')!;
    expect(hfr.images).toHaveLength(3);
    for (const image of hfr.images!) {
      expect(screen.getByAltText(image.alt)).toBeInTheDocument();
    }
  });

  it('keeps every photo row to at most three images', () => {
    for (const e of experienceData) {
      expect((e.images ?? []).length).toBeLessThanOrEqual(3);
    }
  });
});
