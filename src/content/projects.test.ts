import { projects } from './projects';

describe('projects data', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
  });

  it('each project has required fields', () => {
    for (const p of projects) {
      expect(p.id).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(Array.isArray(p.techStack)).toBe(true);
      expect(p.techStack.length).toBeGreaterThan(0);
    }
  });

  it('each project has a unique id', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('includes the wearable companion robot project', () => {
    expect(projects.some((p) => p.id === 'companion-robot')).toBe(true);
  });
});

describe('project header details', () => {
  const byId = (id: string) => projects.find((p) => p.id === id)!;

  it('does not list Creo on projects that were built in other tools', () => {
    for (const id of ['tyler', 'stress-analysis', 'prosthetic']) {
      expect(byId(id).techStack, id).not.toContain('Creo');
    }
    expect(byId('stress-analysis').techStack).toContain('SolidWorks');
    expect(byId('prosthetic').techStack).toContain('SolidWorks');
  });

  it('keeps the line under each title to the organisation only', () => {
    expect(byId('tyler').banner?.name).toBe('Human Friendly Robotics');
    expect(byId('tyler').banner?.location).toBeUndefined();
    expect(byId('stress-analysis').banner?.location).toBeUndefined();
    expect(byId('prosthetic').banner).toBeUndefined();
  });

  it('presents the companion robot as Mauro', () => {
    expect(byId('companion-robot').title).toMatch(/^Mauro/);
  });

  it('says the companion robot was modeled in Creo and keeps the resume numbers', async () => {
    const mauro = byId('companion-robot');
    expect(mauro.techStack[0]).toBe('Creo');
    const { getNarrative } = await import('./narratives');
    const text = JSON.stringify(getNarrative('companion-robot')) + JSON.stringify(mauro);
    expect(text).not.toMatch(/cadquery/i);
    expect(text).not.toMatch(/ratio is about 1\.5|about 1\.5/i);
    expect(text).toContain('2:1 four-bar');
    expect(text).toContain('20% of stall torque');
    expect(text).toContain('60%');
  });
});
