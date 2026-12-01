import type { Hackathon } from '@/content/hackathons';
import { hackathons } from '@/content/hackathons';
import type { Project } from '@/content/projects';

export interface ProjectLink {
  label: string;
  url: string;
  locked?: boolean;
}

/** First sentence of a paragraph (falls back to the whole text). */
export function firstSentence(text: string): string {
  const match = text.match(/^.+?[.!?](?=\s|$)/);
  return (match ? match[0] : text).trim();
}

/** Trims text to roughly `max` characters at a sentence boundary when possible,
 *  otherwise at a word boundary with an ellipsis. */
export function trimStatement(text: string, max = 220): string {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim()) return out.trim();
  const cut = text.slice(0, max).replace(/\s+\S*$/, '');
  return `${cut}…`;
}

/** Live/store links, extra links, and source repos (public or private-locked). */
export function buildExternalLinks(project: Project): ProjectLink[] {
  const liveLabel = project.liveUrl
    ? project.liveUrl.includes('apps.apple.com')
      ? 'App Store'
      : project.liveUrl.includes('play.google.com')
        ? 'Google Play'
        : 'Website'
    : null;
  return [
    ...(project.liveUrl && liveLabel ? [{ label: liveLabel, url: project.liveUrl }] : []),
    ...(project.playUrl ? [{ label: 'Google Play', url: project.playUrl }] : []),
    ...(project.links ?? []),
    ...(project.repos ??
      (project.githubUrl
        ? [
            {
              label: project.githubPrivate ? 'GitHub' : 'View on GitHub',
              url: project.githubUrl,
              locked: project.githubPrivate,
            },
          ]
        : [])),
  ];
}

type HeroHackathon = Hackathon | NonNullable<Project['hackathon']>;

/** A project's own hackathon record, a shared one by id, or nothing. */
export function resolveHeroHackathon(project: Project): HeroHackathon | null {
  return (
    project.hackathon ??
    (project.hackathonId ? (hackathons.find((h) => h.id === project.hackathonId) ?? null) : null)
  );
}
