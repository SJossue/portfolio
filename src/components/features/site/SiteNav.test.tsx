import { render, screen } from '@testing-library/react';

import SiteNav from './SiteNav';

vi.mock('next/navigation', () => ({ usePathname: () => '/experience' }));

describe('SiteNav', () => {
  it('shows the name with its capitals in the header', () => {
    render(<SiteNav />);
    expect(screen.getByRole('link', { name: 'Jossue Sarango' })).toHaveAttribute('href', '/');
  });

  it('keeps the tab labels lowercase', () => {
    render(<SiteNav />);
    for (const label of ['overview', 'projects', 'experience', 'research']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('hosts the assistant as an icon button at the right of the bar', () => {
    render(<SiteNav />);
    const button = screen.getByRole('button', { name: "Ask Jossue's assistant" });
    expect(button.querySelector('svg')).not.toBeNull();
    expect(button).not.toHaveTextContent(/ask/i);
    expect(button.closest('header')).not.toBeNull();
  });
});
