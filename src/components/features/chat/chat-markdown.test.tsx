import { render } from '@testing-library/react';

import { renderChatMarkdown } from '@/components/features/chat/chat-markdown';

function renderText(text: string) {
  return render(<div data-testid="out">{renderChatMarkdown(text)}</div>);
}

describe('renderChatMarkdown', () => {
  it('renders plain text unchanged', () => {
    const { getByTestId } = renderText('hello world');
    expect(getByTestId('out').textContent).toBe('hello world');
  });

  it('renders **bold** as <strong>', () => {
    const { container } = renderText('this is **bold** text');
    const strong = container.querySelector('strong');
    expect(strong?.textContent).toBe('bold');
  });

  it('renders *italic* as <em>', () => {
    const { container } = renderText('this is *italic* text');
    expect(container.querySelector('em')?.textContent).toBe('italic');
  });

  it('renders `code` as <code>', () => {
    const { container } = renderText('use `npm run dev`');
    expect(container.querySelector('code')?.textContent).toBe('npm run dev');
  });

  it('renders explicit internal [label](/path) link', () => {
    const { container } = renderText('see [projects](/projects) page');
    const link = container.querySelector('a[href="/projects"]');
    expect(link?.textContent).toBe('projects');
  });

  it('renders explicit external link with target=_blank', () => {
    const { container } = renderText('visit [site](https://example.com)');
    const link = container.querySelector('a[href="https://example.com"]');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toContain('noopener');
  });

  it('refuses unsafe hrefs like javascript:', () => {
    const { container } = renderText('[x](javascript:alert(1))');
    expect(container.querySelector('a')).toBeNull();
    expect(container.textContent).toContain('x');
  });

  it('autolinks "Projects page" to /projects', () => {
    const { container } = renderText('check out the Projects page for more');
    const link = container.querySelector('a[href="/projects"]');
    expect(link?.textContent).toBe('Projects page');
  });

  it('prefers the full project title over its short name', () => {
    const { container } = renderText('see Tyler: Autonomous Tile-Setting Robot today');
    const links = container.querySelectorAll('a[href="/projects/tyler"]');
    expect(links.length).toBe(1);
    expect(links[0].textContent).toBe('Tyler: Autonomous Tile-Setting Robot');
  });

  it('only autolinks first occurrence per href in a message', () => {
    const { container } = renderText('Tyler is cool, Tyler has a robot');
    const links = container.querySelectorAll('a[href="/projects/tyler"]');
    expect(links.length).toBe(1);
  });

  it('autolinks GitHub as external', () => {
    const { container } = renderText('find me on GitHub');
    const link = container.querySelector('a[target="_blank"]');
    expect(link?.getAttribute('href')).toContain('github.com');
    expect(link?.textContent).toBe('GitHub');
  });

  it('combines bold and autolink in one message', () => {
    const { container } = renderText('**proud** of the Experience page');
    expect(container.querySelector('strong')?.textContent).toBe('proud');
    expect(container.querySelector('a[href="/experience"]')?.textContent).toBe('Experience page');
  });

  it('matches autolink case-insensitively', () => {
    const { container } = renderText('check GITHUB');
    const link = container.querySelector('a[target="_blank"]');
    expect(link?.textContent).toBe('GITHUB');
  });

  it('does not match autolink inside a larger word', () => {
    const { container } = renderText('Projects pagerocks is not a link');
    expect(container.querySelector('a[href="/projects"]')).toBeNull();
  });

  it('preserves newlines in plain text', () => {
    const { getByTestId } = renderText('line one\nline two');
    expect(getByTestId('out').textContent).toBe('line one\nline two');
  });

  it('autolinks keywords inside **bold**', () => {
    const { container } = renderText('check out the **Projects page** now');
    const strong = container.querySelector('strong');
    expect(strong).not.toBeNull();
    const link = strong?.querySelector('a[href="/projects"]');
    expect(link?.textContent).toBe('Projects page');
  });

  it('bold-nested autolink still enforces first-occurrence per href', () => {
    const { container } = renderText('**Tyler** is great, and Tyler rocks');
    expect(container.querySelectorAll('a[href="/projects/tyler"]').length).toBe(1);
  });
});
