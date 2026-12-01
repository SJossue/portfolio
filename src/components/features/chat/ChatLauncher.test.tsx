import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ChatLauncher from '@/components/features/chat/ChatLauncher';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

vi.mock('@/components/features/chat/ChatPanel', () => ({
  default: ({ id, open, onClose }: { id: string; open: boolean; onClose: () => void }) =>
    open ? (
      <div role="dialog" aria-label="Chat with Jossue's assistant" id={id}>
        <button type="button" onClick={onClose}>
          Close chat
        </button>
      </div>
    ) : null,
}));

describe('ChatLauncher', () => {
  beforeEach(() => {
    pathname = '/';
  });

  it('renders a labelled launcher button and no dialog initially', () => {
    render(<ChatLauncher />);
    const button = screen.getByRole('button', { name: /ask jossue/i });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the dialog on click and returns focus to the launcher on close', async () => {
    const user = userEvent.setup();
    render(<ChatLauncher />);
    const button = screen.getByRole('button', { name: /ask jossue/i });
    await user.click(button);
    expect(await screen.findByRole('dialog', { name: /chat with jossue/i })).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: 'Close chat' }));
    await waitFor(() => expect(button).toHaveFocus());
  });

  it.each(['/book', '/book/cancel', '/ivp-committee'])('is hidden on %s', (path) => {
    pathname = path;
    render(<ChatLauncher />);
    expect(screen.queryByRole('button', { name: /ask jossue/i })).toBeNull();
  });
});
