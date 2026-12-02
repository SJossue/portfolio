import { render, screen } from '@testing-library/react';

import ExperiencePage from './page';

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

describe('Experience page header', () => {
  it('frames the roles as a path that builds step by step', () => {
    render(<ExperiencePage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Professional Journey' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('A progression of roles, each one building on the last.'),
    ).toBeInTheDocument();
  });
});
