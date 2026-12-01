import { render, screen } from '@testing-library/react';

import PageHeader from './PageHeader';

describe('PageHeader', () => {
  it('renders one h1 title and a subtitle, with no image', () => {
    const { container } = render(<PageHeader title="hello" subtitle="sub" />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'hello' })).toBeInTheDocument();
    expect(screen.getByText('sub')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });

  it('omits the subtitle when not provided', () => {
    const { container } = render(<PageHeader title="t" />);
    expect(container.querySelector('p')).toBeNull();
  });
});
