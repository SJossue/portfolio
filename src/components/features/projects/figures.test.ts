import { projects } from '@/content/projects';

import { type Figure, groupFigures, planFigures } from './figures';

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

  it('turns three or more portraits into a strip', () => {
    const groups = groupFigures([fig('a', 'portrait'), fig('b', 'portrait'), fig('c', 'portrait')]);
    expect(groups).toHaveLength(1);
    expect(groups[0].kind).toBe('strip');
  });

  it('pairs two portraits and never mixes orientations in a group', () => {
    const groups = groupFigures([
      fig('a', 'portrait'),
      fig('b', 'portrait'),
      fig('c', 'landscape'),
    ]);
    expect(groups.map((g) => g.kind)).toEqual(['pair', 'solo']);
    expect(groups[1].figures[0].orientation).toBe('landscape');
  });
});

describe('planFigures', () => {
  it('shows every project image exactly once, inline or in the carousel', () => {
    for (const project of projects) {
      const expected = [project.heroImage, ...(project.images ?? [])].filter(
        (s, i, all): s is string => !!s && all.indexOf(s) === i,
      );
      const plan = planFigures(project);
      expect(plan.all.map((f) => f.src).sort()).toEqual([...expected].sort());
    }
  });

  it('opens with the hero after the first section', () => {
    const tyler = projects.find((p) => p.id === 'tyler')!;
    const plan = planFigures(tyler);
    expect(plan.bySlot.scope?.[0].figures[0].src).toBe(tyler.heroImage);
  });

  it('sends overflow to the carousel', () => {
    const app = projects.find((p) => p.id === 'shpe-app')!;
    const plan = planFigures(app);
    expect(
      plan.carousel.length +
        Object.values(plan.bySlot)
          .flat()
          .flatMap((g) => g!.figures).length,
    ).toBe(plan.all.length);
  });
});
