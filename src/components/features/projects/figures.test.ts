import { projects } from '@/content/projects';

import { type Figure, groupFigures, planFigures, rowSizes } from './figures';

const fig = (src: string, orientation: Figure['orientation']): Figure => ({
  src,
  width: 100,
  height: orientation === 'portrait' ? 200 : orientation === 'square' ? 100 : 50,
  orientation,
  caption: src,
});

describe('groupFigures', () => {
  it('pairs landscapes and leaves an odd one solo', () => {
    const groups = groupFigures([
      fig('a', 'landscape'),
      fig('b', 'landscape'),
      fig('c', 'landscape'),
    ]);
    expect(groups.map((g) => g.kind)).toEqual(['pair', 'solo']);
  });

  it('places up to three portraits side by side in a row', () => {
    const groups = groupFigures([fig('a', 'portrait'), fig('b', 'portrait'), fig('c', 'portrait')]);
    expect(groups).toHaveLength(1);
    expect(groups[0].kind).toBe('row');
  });

  it('rebalances runs so no portrait is left alone', () => {
    expect(rowSizes(1)).toEqual([1]);
    expect(rowSizes(2)).toEqual([2]);
    expect(rowSizes(3)).toEqual([3]);
    expect(rowSizes(4)).toEqual([2, 2]);
    expect(rowSizes(5)).toEqual([3, 2]);
    expect(rowSizes(6)).toEqual([3, 3]);
    expect(rowSizes(7)).toEqual([3, 2, 2]);
    expect(rowSizes(10)).toEqual([3, 3, 2, 2]);
  });

  it('never mixes orientations in a group', () => {
    const groups = groupFigures([
      fig('a', 'portrait'),
      fig('b', 'portrait'),
      fig('c', 'landscape'),
    ]);
    expect(groups.map((g) => g.kind)).toEqual(['row', 'solo']);
    expect(groups[1].figures[0].orientation).toBe('landscape');
  });
});

describe('planFigures', () => {
  it('shows every project image exactly once, inline or in the carousel', () => {
    for (const project of projects) {
      const expected = [project.heroImage, ...(project.images ?? [])].filter(
        (s, i, all): s is string => !!s && all.indexOf(s) === i,
      );
      for (const sections of [1, 3, 5]) {
        const plan = planFigures(project, sections);
        expect(plan.all.map((f) => f.src).sort()).toEqual([...expected].sort());
      }
    }
  });

  it('opens with the hero after the first section', () => {
    const tyler = projects.find((p) => p.id === 'tyler')!;
    const plan = planFigures(tyler, 4);
    expect(plan.bySlot[0][0].figures[0].src).toBe(tyler.heroImage);
  });

  it('spreads groups evenly through longer stories', () => {
    const tyler = projects.find((p) => p.id === 'tyler')!;
    const plan = planFigures(tyler, 6);
    const slots = Object.keys(plan.bySlot).map(Number);
    expect(slots.length).toBeGreaterThan(1);
    expect(Math.max(...slots)).toBeGreaterThan(1);
  });

  it('sends overflow to the carousel', () => {
    const app = projects.find((p) => p.id === 'shpe-app')!;
    const plan = planFigures(app, 2);
    const inline = Object.values(plan.bySlot)
      .flat()
      .flatMap((g) => g.figures).length;
    expect(inline + plan.carousel.length).toBe(plan.all.length);
    expect(plan.carousel.length).toBeGreaterThan(0);
  });
});
