import { aboutData } from './about';

describe('aboutData', () => {
  it('has a non-empty bio', () => {
    expect(aboutData.bio.length).toBeGreaterThan(0);
  });

  it('has skill groups with items', () => {
    expect(aboutData.skills.length).toBeGreaterThan(0);
    for (const group of aboutData.skills) {
      expect(group.category).toBeTruthy();
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it('has highlights with label and value', () => {
    expect(aboutData.highlights.length).toBeGreaterThan(0);
    for (const h of aboutData.highlights) {
      expect(h.label).toBeTruthy();
      expect(h.value).toBeTruthy();
    }
  });

  it('lists what I am currently doing', () => {
    expect(Array.isArray(aboutData.currently)).toBe(true);
    expect(aboutData.currently.length).toBeGreaterThan(0);
    for (const item of aboutData.currently) {
      expect(item).toBeTruthy();
    }
  });
});

describe('aboutData story', () => {
  it('opens with the two overview paragraphs, which also begin the full bio', () => {
    expect(aboutData.story).toHaveLength(2);
    expect(aboutData.story[0]).toMatch(/^From harvesting limes in Ecuador/);
    expect(aboutData.story[1]).toMatch(/^As the first in my family/);
    expect(aboutData.bio.startsWith(aboutData.story.join(' '))).toBe(true);
  });
});
