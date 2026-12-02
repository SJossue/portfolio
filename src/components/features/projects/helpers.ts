import type { Hackathon } from '@/content/hackathons';
import { hackathons } from '@/content/hackathons';
import type { Project } from '@/content/projects';

export interface ProjectLink {
  label: string;
  url: string;
  locked?: boolean;
}

/** Split text into sentences. A sentence ends at . ! or ? (plus any closing quote or
 *  bracket) followed by whitespace and a capital, so decimals ("1.5×", "5.0★"), "e.g." and
 *  similar never end one early. */
export function splitSentences(text: string): string[] {
  return text
    .trim()
    .split(/(?<=[.!?]["”’')\]]*)\s+(?=["“‘'(\[]*[A-Z])/)
    .filter(Boolean);
}

/** First sentence of a paragraph (falls back to the whole text). */
export function firstSentence(text: string): string {
  return splitSentences(text)[0] ?? text.trim();
}

/** Whole sentences up to roughly `max` characters. Never cuts a sentence short: when even
 *  the first one is longer than `max`, it is returned in full. */
export function trimStatement(text: string, max = 220): string {
  const trimmed = text.trim();
  if (trimmed.length <= max) return trimmed;
  const sentences = splitSentences(trimmed);
  let out = '';
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > max) break;
    out = next;
  }
  return out || (sentences[0] ?? trimmed);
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
