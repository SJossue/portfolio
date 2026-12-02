import type { Metadata } from 'next';

import { metadata as blogMetadata } from './blog/page';
import { metadata as bookMetadata } from './book/page';
import { metadata as experienceMetadata } from './experience/page';
import { generateMetadata as projectMetadata } from './projects/[id]/page';
import { metadata as projectsMetadata } from './projects/page';
import { metadata as researchMetadata } from './research/page';
import { metadata as resourcesMetadata } from './resources/page';

// The browser tab should always read "Jossue Sarango", so no page may set its own
// <title>; each one inherits the root layout's.
describe('browser tab title', () => {
  const pages: [string, Metadata][] = [
    ['blog', blogMetadata],
    ['book', bookMetadata],
    ['experience', experienceMetadata],
    ['projects', projectsMetadata],
    ['research', researchMetadata],
    ['resources', resourcesMetadata],
  ];

  it.each(pages)('%s does not override the title', (_name, metadata) => {
    expect(metadata.title).toBeUndefined();
  });

  it('a project case study does not override the title', async () => {
    const metadata = await projectMetadata({ params: Promise.resolve({ id: 'tyler' }) });
    expect(metadata.title).toBeUndefined();
  });
});
