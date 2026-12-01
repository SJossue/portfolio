import { render, screen } from '@testing-library/react';

import PageBanner from './PageBanner';

describe('PageBanner', () => {
  it('renders one h1 title, subtitle, and described photo', () => {
    render(
      <PageBanner
        image="/work/PSEG-intern2.jpg"
        alt="At the PSEG site"
        title="hello"
        subtitle="sub"
      />,
    );
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'hello' })).toBeInTheDocument();
    expect(screen.getByText('sub')).toBeInTheDocument();
    expect(screen.getByAltText('At the PSEG site')).toBeInTheDocument();
  });

  it('omits the subtitle when not provided', () => {
    const { container } = render(<PageBanner image="/a.jpg" alt="a" title="t" />);
    expect(container.querySelector('p')).toBeNull();
  });
});
