import { render, screen } from '@testing-library/react';

import { projects } from '@/content/projects';

import ProjectPage, { generateStaticParams } from './[id]/page';
import ProjectsPage from './page';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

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

describe('Projects index', () => {
  it('links every project to its case study', () => {
    render(<ProjectsPage />);
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    for (const p of projects) {
      const link = screen
        .getAllByRole('link')
        .find((a) => a.getAttribute('href') === `/projects/${p.id}`);
      expect(link).toBeDefined();
      expect(link).toHaveTextContent(p.title);
    }
  });
});

describe('Project case study', () => {
  it('statically generates every project id', () => {
    expect(generateStaticParams()).toEqual(projects.map((p) => ({ id: p.id })));
  });

  it('renders a known project with back link and pager', async () => {
    const project = projects[0];
    render(await ProjectPage({ params: Promise.resolve({ id: project.id }) }));
    expect(screen.getByRole('heading', { level: 1, name: project.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /all projects/i })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByRole('navigation', { name: 'More projects' })).toBeInTheDocument();
  });

  it('calls notFound for an unknown id', async () => {
    await expect(ProjectPage({ params: Promise.resolve({ id: 'nope' }) })).rejects.toThrow(
      'NEXT_NOT_FOUND',
    );
  });
});

describe('case study related links', () => {
  it('renders the external-link arrow as a character, not a literal entity', async () => {
    const ui = await ProjectPage({ params: Promise.resolve({ id: 'shpe-app' }) });
    const { container } = render(ui);
    expect(container.textContent).not.toMatch(/&nearr;|&NEARR;/i);
    expect(screen.getByRole('link', { name: /App Store/i })).toHaveTextContent('↗');
  });
});

describe('Projects page header', () => {
  it('opens with the personal projects title and subtitle', () => {
    render(<ProjectsPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Personal Projects' }),
    ).toBeInTheDocument();
  });
});

describe('Projects page subheading', () => {
  it('reads as a quiet summary of the work', () => {
    render(<ProjectsPage />);
    expect(
      screen.getByText('An amalgamation of projects that I’ve worked on.'),
    ).toBeInTheDocument();
  });
});
