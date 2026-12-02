import { render, screen } from '@testing-library/react';

import SiteFooter from './SiteFooter';

vi.mock('next/navigation', () => ({ usePathname: () => '/projects' }));

describe('SiteFooter', () => {
  it('closes with "Let\'s build"', () => {
    render(<SiteFooter />);
    expect(screen.getByText("Let's build")).toBeInTheDocument();
    expect(screen.queryByText(/built by/i)).toBeNull();
  });
});
