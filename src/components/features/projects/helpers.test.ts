import { projects } from '@/content/projects';

import { firstSentence, splitSentences, trimStatement } from './helpers';

describe('splitSentences', () => {
  it('does not split inside decimals, stars or multipliers', () => {
    expect(
      splitSentences('Live on the App Store (5.0★) and Google Play. A second sentence.'),
    ).toEqual(['Live on the App Store (5.0★) and Google Play.', 'A second sentence.']);
    expect(splitSentences('Cut weight at a 1.5× factor of safety. Then 3.6 lb more.')).toEqual([
      'Cut weight at a 1.5× factor of safety.',
      'Then 3.6 lb more.',
    ]);
  });

  it('does not split after e.g. or inside a quoted request', () => {
    expect(splitSentences('Use tools, e.g. a servo. Next one.')).toEqual([
      'Use tools, e.g. a servo.',
      'Next one.',
    ]);
    expect(splitSentences('Ask “did I take my meds?” and it answers. Done.')).toEqual([
      'Ask “did I take my meds?” and it answers.',
      'Done.',
    ]);
  });
});

describe('trimStatement', () => {
  it('keeps short text as is', () => {
    expect(trimStatement('A short one.')).toBe('A short one.');
  });

  it('keeps whole sentences, joined with a space, and never ends in an ellipsis', () => {
    const text = `${'A'.repeat(100)}. ${'B'.repeat(100)}. ${'C'.repeat(100)}.`;
    expect(trimStatement(text, 220)).toBe(`${'A'.repeat(100)}. ${'B'.repeat(100)}.`);
  });

  it('returns a too-long first sentence in full instead of cutting it', () => {
    const long = `${'word '.repeat(80).trim()}. Another.`;
    const out = trimStatement(long, 100);
    expect(out).toBe(`${'word '.repeat(80).trim()}.`);
    expect(out).not.toContain('…');
  });
});

describe('what the Projects index shows for every project', () => {
  it.each(projects.map((p) => [p.id, p] as const))('%s reads as complete sentences', (_id, p) => {
    const card = firstSentence(p.description);
    const statement = trimStatement(p.highlight ?? p.outcome ?? p.description);
    for (const text of [card, statement]) {
      expect(text).toMatch(/^[A-Z0-9“"]/);
      expect(text).toMatch(/[.!?”"]$/);
      expect(text).not.toContain('…');
    }
  });

  it('keeps every highlight to one sentence under 220 characters', () => {
    for (const p of projects.filter((x) => x.highlight)) {
      expect(splitSentences(p.highlight!), p.id).toHaveLength(1);
      expect(p.highlight!.length, p.id).toBeLessThanOrEqual(220);
    }
  });
});
