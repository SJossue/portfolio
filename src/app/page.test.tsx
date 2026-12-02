import { render, screen, within } from '@testing-library/react';

import { aboutData } from '@/content/about';

import Home from './page';

beforeAll(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
});

describe('Home page', () => {
  it('renders the main landmark with skip-link id', () => {
    render(<Home />);
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  });

  it('has a single h1 with the name', () => {
    render(<Home />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(aboutData.name);
  });

  it('links robots, apps and communities inline', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: 'robots' })).toHaveAttribute('href', '/projects/tyler');
    expect(screen.getByRole('link', { name: 'apps' })).toHaveAttribute(
      'href',
      '/projects/shpe-app',
    );
    expect(screen.getByRole('link', { name: 'communities' })).toHaveAttribute(
      'href',
      '/experience',
    );
  });

  it('lists what i am up to from aboutData.currently', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: /what i'm up to/i });
    expect(screen.getByRole('heading', { level: 2, name: /what i'm up to:/i })).toBeInTheDocument();
    expect(within(section).getAllByRole('listitem')).toHaveLength(aboutData.currently.length);
  });

  it('lists what i like to create with links', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: /what i like to create/i });
    expect(within(section).getAllByRole('listitem')).toHaveLength(4);
    expect(within(section).getByRole('link', { name: 'Tyler' })).toHaveAttribute(
      'href',
      '/projects/tyler',
    );
    expect(within(section).getByRole('link', { name: 'SHPE NJIT app' })).toHaveAttribute(
      'href',
      '/projects/shpe-app',
    );
    expect(within(section).getByRole('link', { name: 'command center' })).toHaveAttribute(
      'href',
      '/blog/building-my-own-command-center',
    );
  });

  it('shows the opening story paragraphs from aboutData', () => {
    render(<Home />);
    for (const paragraph of aboutData.story) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it('links mechanical engineering to the research page', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: 'mechanical engineering' })).toHaveAttribute(
      'href',
      '/research',
    );
  });

  it('no longer links to a me page', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('a[href="/me"]')).toBeNull();
  });

  it('links the organisations in the up-to list to their sites', () => {
    render(<Home />);
    const section = screen.getByRole('heading', { name: /what i'm up to:/i }).closest('section')!;
    expect(
      within(section).getByRole('link', { name: 'NJIT Career Development Services' }),
    ).toHaveAttribute('href', 'https://www.njit.edu/careerservices');
    expect(within(section).getByRole('link', { name: 'SHPE NJIT' })).toHaveAttribute(
      'href',
      'https://shpenjit.org',
    );
    expect(within(section).getByRole('link', { name: 'MLT' })).toHaveAttribute(
      'href',
      'https://mlt.org',
    );
  });

  it('renders the intro overlay hidden from assistive tech', () => {
    document.documentElement.dataset.intro = 'play';
    const { container } = render(<Home />);
    expect(container.querySelector('.intro-overlay')).toHaveAttribute('aria-hidden', 'true');
    delete document.documentElement.dataset.intro;
  });

  it('removes the intro overlay when it was already seen', () => {
    document.documentElement.dataset.intro = 'seen';
    const { container } = render(<Home />);
    expect(container.querySelector('.intro-overlay')).toBeNull();
    delete document.documentElement.dataset.intro;
  });
});

describe('Home page capitalization', () => {
  it('uses sentence case for the running text and list headings', () => {
    render(<Home />);
    expect(screen.getByText("Hi! I'm Jossue.")).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: "What I'm up to:" })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What I like to create:' }),
    ).toBeInTheDocument();
  });
});
