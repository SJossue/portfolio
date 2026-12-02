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

  it('opens with the velocity intro', () => {
    render(<Home />);
    expect(screen.getByText("Hi! I'm Jossue and I like velocity.")).toBeInTheDocument();
    expect(screen.getByText('Fast compute. Fast vehicles. Fast machinery.')).toBeInTheDocument();
    expect(screen.getByText(/Think and Grow Rich/)).toBeInTheDocument();
  });

  it('lists what i am up to from aboutData.currently', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: /what i'm up to/i });
    expect(screen.getByRole('heading', { level: 2, name: /what i'm up to:/i })).toBeInTheDocument();
    expect(within(section).getAllByRole('listitem')).toHaveLength(aboutData.currently.length);
  });

  it('lists what i like to create and links the Instagram handle', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: /what i like to create/i });
    expect(within(section).getAllByRole('listitem')).toHaveLength(4);
    expect(within(section).getByRole('link', { name: '@xjossues' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/xjossues/',
    );
  });

  it('no longer shows the old story paragraphs on the overview', () => {
    render(<Home />);
    expect(screen.queryByText(/harvesting limes/i)).toBeNull();
  });

  it('no longer links to a me page', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('a[href="/me"]')).toBeNull();
  });

  it('links the organisations in the up-to list to their sites', () => {
    render(<Home />);
    const section = screen.getByRole('heading', { name: /what i'm up to:/i }).closest('section')!;
    expect(within(section).getByRole('link', { name: 'Mechanical Engineering' })).toHaveAttribute(
      'href',
      '/research',
    );
    expect(within(section).getByRole('link', { name: 'CDS' })).toHaveAttribute(
      'href',
      'https://www.njit.edu/careerservices',
    );
    expect(within(section).getByRole('link', { name: 'SHPE NJIT' })).toHaveAttribute(
      'href',
      'https://shpenjit.org',
    );
    expect(within(section).getByRole('link', { name: 'Resident Assistant' })).toHaveAttribute(
      'href',
      'https://www.njit.edu/reslife',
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
    expect(screen.getByText("Hi! I'm Jossue and I like velocity.")).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: "What I'm up to:" })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What I like to create:' }),
    ).toBeInTheDocument();
  });
});
