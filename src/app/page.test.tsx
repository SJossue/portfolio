import { render, screen, within } from '@testing-library/react';

import { aboutData } from '@/content/about';

import Home from './page';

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

  it('lists what i am up to from aboutData.currently', () => {
    render(<Home />);
    const section = screen.getByRole('region', { name: /what i'm up to/i });
    expect(within(section).getAllByRole('listitem')).toHaveLength(aboutData.currently.length);
  });

  it('links to the four tabs', () => {
    render(<Home />);
    for (const [label, href] of [
      ['projects', '/projects'],
      ['experience', '/experience'],
      ['education', '/education'],
      ['me', '/me'],
    ]) {
      expect(screen.getByRole('link', { name: new RegExp(`^${label}`) })).toHaveAttribute(
        'href',
        href,
      );
    }
  });
});
