import { contactLinks } from '@/content/contact';
import { projects } from '@/content/projects';

export interface ChatLink {
  patterns: string[];
  href: string;
  external?: boolean;
}

const contactById = Object.fromEntries(contactLinks.map((c) => [c.id, c] as const));

// Short names ("Tyler", "Forge") are the text before the first colon in a title.
const projectLinks: ChatLink[] = projects.map((p) => ({
  patterns: Array.from(new Set([p.title, p.title.split(':')[0]])),
  href: `/projects/${p.id}`,
}));

export const chatLinks: readonly ChatLink[] = [
  ...projectLinks,
  { patterns: ['Projects page', 'Projects tab'], href: '/projects' },
  { patterns: ['Experience page', 'Experience tab'], href: '/experience' },
  { patterns: ['Education page', 'Education tab'], href: '/education' },
  { patterns: ['About page', 'About tab', 'Me page', 'Me tab'], href: '/me' },
  { patterns: ['Blog'], href: '/blog' },
  { patterns: ['Resources page', 'Resources tab'], href: '/resources' },
  { patterns: ['book a call', 'book a meeting'], href: '/book' },
  { patterns: ['GitHub'], href: contactById.github.href, external: true },
  { patterns: ['LinkedIn'], href: contactById.linkedin.href, external: true },
  { patterns: ['Resume', 'resume'], href: contactById.resume.href, external: true },
  {
    patterns: ['email me', 'email Jossue'],
    href: contactById.email.href,
    external: true,
  },
];

export function isSafeHref(href: string): boolean {
  return (
    href.startsWith('/') ||
    href.startsWith('https://') ||
    href.startsWith('http://') ||
    href.startsWith('mailto:')
  );
}

export function isInternalHref(href: string): boolean {
  return href.startsWith('/');
}
