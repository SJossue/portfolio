import { imageCaptions } from '@/content/project-captions';
import { imageDimensions } from '@/content/project-media';
import type { Project } from '@/content/projects';

export type Orientation = 'portrait' | 'square' | 'landscape';

export interface Figure {
  src: string;
  width: number;
  height: number;
  orientation: Orientation;
  caption: string;
}

/** `solo`: one image at its natural width. `pair`: two side by side. `strip`: a row of 3+ portraits. */
export interface FigureGroup {
  kind: 'solo' | 'pair' | 'strip';
  figures: Figure[];
}

export type Slot = 'scope' | 'approach' | 'outcome';

export interface FigurePlan {
  /** Groups to render after each section's text. */
  bySlot: Partial<Record<Slot, FigureGroup[]>>;
  /** Everything that did not fit inline, shown as a carousel. */
  carousel: Figure[];
  /** Every figure in display order, for the lightbox. */
  all: Figure[];
}

const MAX_STRIP = 5;

function orientationOf(width: number, height: number): Orientation {
  const ratio = height / width;
  if (ratio >= 1.2) return 'portrait';
  if (ratio <= 0.85) return 'landscape';
  return 'square';
}

function toFigure(src: string, title: string): Figure {
  const [width, height] = imageDimensions[src] ?? [1600, 900];
  return {
    src,
    width,
    height,
    orientation: orientationOf(width, height),
    caption: imageCaptions[src] ?? title,
  };
}

/** Group runs of same-orientation images: portraits into strips or pairs, the rest into pairs. */
export function groupFigures(figures: Figure[]): FigureGroup[] {
  const groups: FigureGroup[] = [];
  let i = 0;
  while (i < figures.length) {
    const first = figures[i];
    const portrait = first.orientation === 'portrait';
    let end = i + 1;
    while (end < figures.length && (figures[end].orientation === 'portrait') === portrait) {
      end += 1;
    }
    const run = figures.slice(i, end);
    if (portrait && run.length >= 3) {
      for (let s = 0; s < run.length; s += MAX_STRIP) {
        const chunk = run.slice(s, s + MAX_STRIP);
        groups.push({
          kind: chunk.length >= 3 ? 'strip' : chunk.length === 2 ? 'pair' : 'solo',
          figures: chunk,
        });
      }
    } else {
      for (let s = 0; s < run.length; s += 2) {
        const chunk = run.slice(s, s + 2);
        groups.push({ kind: chunk.length === 2 ? 'pair' : 'solo', figures: chunk });
      }
    }
    i = end;
  }
  return groups;
}

/**
 * Lay a project's images out like a magazine case study: the hero opens the story
 * after the first section, later groups follow the approach and the results, and
 * whatever is left becomes a carousel so the prose stays uncluttered.
 */
export function planFigures(project: Project): FigurePlan {
  const sources = [project.heroImage, ...(project.images ?? [])].filter(
    (src, i, all): src is string => !!src && all.indexOf(src) === i,
  );
  const figures = sources.map((src) => toFigure(src, project.title));

  const slots: Slot[] = (['scope', 'approach', 'outcome'] as const).filter((s) => !!project[s]);
  const hero = project.heroImage ? figures[0] : undefined;
  const rest = hero ? figures.slice(1) : figures;
  const groups = [
    ...(hero ? [{ kind: 'solo', figures: [hero] } as FigureGroup] : []),
    ...groupFigures(rest),
  ];

  const bySlot: FigurePlan['bySlot'] = {};
  const inlineCount = Math.min(slots.length, groups.length);
  slots.slice(0, inlineCount).forEach((slot, i) => {
    bySlot[slot] = [groups[i]];
  });
  const carousel = groups.slice(inlineCount).flatMap((g) => g.figures);

  const all = [
    ...slots
      .slice(0, inlineCount)
      .flatMap((slot) => (bySlot[slot] ?? []).flatMap((g) => g.figures)),
    ...carousel,
  ];
  return { bySlot, carousel, all };
}
