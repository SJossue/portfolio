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

/** `solo`: one image. `pair`: two landscape or square tiles side by side. `row`: up to three portraits across. */
export interface FigureGroup {
  kind: 'solo' | 'pair' | 'row';
  figures: Figure[];
}

export interface FigurePlan {
  /** Groups to render after the text of the section at each index. */
  bySlot: Record<number, FigureGroup[]>;
  /** Everything that did not fit inline, shown as a carousel. */
  carousel: Figure[];
  /** Every figure in display order, for the lightbox. */
  all: Figure[];
}

/** Vertical images sit three across, like the reference's pairs but narrower. */
const MAX_PORTRAITS_PER_ROW = 3;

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

/** Row sizes for a run of portraits: threes, rebalanced so a run of four or more never ends in a lone image. */
export function rowSizes(count: number): number[] {
  if (count <= MAX_PORTRAITS_PER_ROW) return [count];
  const sizes: number[] = [];
  let left = count;
  while (left > 0) {
    if (left % MAX_PORTRAITS_PER_ROW === 1 && left <= 4) {
      sizes.push(2, 2);
      break;
    }
    const take = Math.min(MAX_PORTRAITS_PER_ROW, left);
    sizes.push(take);
    left -= take;
  }
  return sizes;
}

/** Group runs of same-orientation images: portraits into rows of up to three, the rest into pairs. */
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
    if (portrait) {
      for (const size of rowSizes(run.length)) {
        groups.push({ kind: size === 1 ? 'solo' : 'row', figures: run.splice(0, size) });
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

/** Evenly spaced section indexes for `count` groups: 3 groups over 5 sections land on 0, 1 and 3. */
function spreadSlots(count: number, sections: number): number[] {
  return Array.from({ length: count }, (_, i) => Math.floor((i * sections) / count));
}

/**
 * Lay a project's images out like a magazine case study: the hero opens the story
 * after the first section, later groups are spread evenly through the rest, and
 * whatever is left becomes a carousel so the prose stays uncluttered.
 */
export function planFigures(project: Project, sectionCount: number): FigurePlan {
  const sources = [project.heroImage, ...(project.images ?? [])].filter(
    (src, i, all): src is string => !!src && all.indexOf(src) === i,
  );
  const figures = sources.map((src) => toFigure(src, project.title));

  const hero = project.heroImage ? figures[0] : undefined;
  const rest = hero ? figures.slice(1) : figures;
  const groups: FigureGroup[] = [
    ...(hero ? [{ kind: 'solo', figures: [hero] } as FigureGroup] : []),
    ...groupFigures(rest),
  ];

  const bySlot: FigurePlan['bySlot'] = {};
  const inlineCount = Math.min(sectionCount, groups.length);
  spreadSlots(inlineCount, sectionCount).forEach((slot, i) => {
    bySlot[slot] = [...(bySlot[slot] ?? []), groups[i]];
  });

  const leftover = groups.slice(inlineCount);
  const leftoverCount = leftover.reduce((n, g) => n + g.figures.length, 0);
  let carousel: Figure[] = [];
  if (leftoverCount > 0 && leftoverCount < 3 && inlineCount > 0) {
    // A carousel of one or two images is clumsier than just showing them inline.
    const last = Math.max(...Object.keys(bySlot).map(Number));
    bySlot[last] = [...bySlot[last], ...leftover];
  } else {
    carousel = leftover.flatMap((g) => g.figures);
  }

  const all = [
    ...Object.keys(bySlot)
      .map(Number)
      .sort((a, b) => a - b)
      .flatMap((slot) => bySlot[slot].flatMap((g) => g.figures)),
    ...carousel,
  ];
  return { bySlot, carousel, all };
}
