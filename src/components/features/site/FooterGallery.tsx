'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import type { LightboxImage } from '@/lib/lightbox-store';

const PHOTOS: LightboxImage[] = [
  {
    src: '/projects/tyler/tyler-hero.webp',
    alt: 'Tyler, the tile-setting robot, on a jobsite floor',
  },
  { src: '/jossue/jossue-panelist.jpg', alt: 'Jossue speaking on a panel stage' },
  { src: '/work/PSEG-transformer.jpg', alt: 'A substation transformer from my PSEG internship' },
  { src: '/social/accord-suspension.jpg', alt: 'Close-up of a Honda Accord air suspension build' },
  { src: '/social/shpe-eboard-meeting.jpg', alt: 'SHPE NJIT e-board meeting around a table' },
  { src: '/work/PSEG-intern2.jpg', alt: 'The PSEG intern group in front of a cooling tower' },
  {
    src: '/hackathons/claude-hackathon.jpeg',
    alt: 'Teammates working on laptops at the Claude hackathon',
  },
  {
    src: '/social/jossue-governor-selfie.jpg',
    alt: 'Selfie with the governor at a fellowship event',
  },
];

/** A photo wall closing the overview; each frame opens the shared lightbox. */
export default function FooterGallery() {
  const pathname = usePathname();
  if (pathname !== '/') return null;

  return (
    <section aria-label="Photo gallery" className="mt-16">
      <ul className="grid grid-cols-2 gap-[2vw] md:grid-cols-4">
        {PHOTOS.map((photo, i) => (
          <li key={photo.src}>
            <LightboxTrigger
              images={PHOTOS}
              index={i}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-line"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 22vw, 46vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </LightboxTrigger>
          </li>
        ))}
      </ul>
    </section>
  );
}
