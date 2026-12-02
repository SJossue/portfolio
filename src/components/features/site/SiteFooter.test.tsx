import { render, screen } from '@testing-library/react';

import SiteFooter from './SiteFooter';

vi.mock('next/navigation', () => ({ usePathname: () => '/projects' }));

describe('SiteFooter', () => {
  it('closes with "let\'s build"', () => {
    render(<SiteFooter />);
    expect(screen.getByText("let's build something awesome")).toBeInTheDocument();
    expect(screen.queryByText(/built by/i)).toBeNull();
  });
});
