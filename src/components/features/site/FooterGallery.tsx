'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import type { LightboxImage } from '@/lib/lightbox-store';

const PHOTOS: LightboxImage[] = [
  {
    src: '/home/gallery-outdoor-kitchen.webp',
    alt: 'A simple outdoor kitchen with a stove and a blue water barrel',
  },
  {
    src: '/home/gallery-hillside-house.webp',
    alt: 'A wooden house with a tiled roof on a hillside farm',
  },
  {
    src: '/home/gallery-cleared-path.webp',
    alt: 'Standing on a cleared dirt path among bamboo and banana trees',
  },
  { src: '/home/gallery-sunset-leaves.webp', alt: 'A sunset sky above dark green leaves' },
  {
    src: '/home/gallery-lantern-street.webp',
    alt: 'A quiet street lined with red lanterns and tall trees',
  },
  { src: '/home/gallery-pagoda.webp', alt: 'A seven-story pagoda above a garden' },
  {
    src: '/home/gallery-tide-pool.webp',
    alt: 'A rocky coastline with a clear tide pool and green hills',
  },
  {
    src: '/home/gallery-forest-stairs.webp',
    alt: 'A wooden staircase climbing through a misty forest',
  },
  { src: '/home/gallery-river-bank.webp', alt: 'Looking out over a river from a rocky bank' },
  {
    src: '/home/gallery-mountain-yard.webp',
    alt: 'Mountains behind a dirt yard with banana trees',
  },
  {
    src: '/home/gallery-hillside-street.webp',
    alt: 'A hillside street with a truck being loaded on a sunny day',
  },
  { src: '/home/gallery-mountain-lake.webp', alt: 'A boat on a hazy mountain lake' },
  { src: '/home/gallery-cafe.webp', alt: 'A dim cafe with beams of light over the counter' },
  {
    src: '/home/gallery-lightning-mcqueen.webp',
    alt: 'Posing beside a life-size red Lightning McQueen car',
  },
  { src: '/home/gallery-race-cars.webp', alt: 'Race cars in a banked-track museum display' },
  { src: '/home/gallery-skyline-sunset.webp', alt: 'The Manhattan skyline at sunset from above' },
  {
    src: '/experience/mlt-lobby-letters.webp',
    alt: 'Sitting beside giant black letters in a lobby',
  },
  { src: '/experience/nj-gov-chamber.webp', alt: 'A legislative chamber seen from above' },
  {
    src: '/experience/mlt-conference-seating.webp',
    alt: 'Seated with three others in a hotel conference room',
  },
  {
    src: '/home/gallery-night-structure.webp',
    alt: 'A glowing honeycomb-like staircase structure lit up at night',
  },
  {
    src: '/home/gallery-conference-selfie.webp',
    alt: 'A group selfie of conference attendees in suits and lanyards',
  },
  {
    src: '/home/gallery-microsoft-store.webp',
    alt: 'Posing with a group in front of a Microsoft storefront',
  },
  {
    src: '/home/gallery-staircase-group.webp',
    alt: 'A group of men in suits posing together on a staircase',
  },
  {
    src: '/home/gallery-el-salvador-flag.webp',
    alt: 'Holding an El Salvador flag in front of a row of flags',
  },
  {
    src: '/social/jossue-accord-photo.jpg',
    alt: 'Standing beside a lowered white Honda Accord on a city street',
  },
  {
    src: '/social/accord-mechanic-work.jpg',
    alt: 'Changing a wheel on a gray Honda Accord at the curb',
  },
  { src: '/home/gallery-white-accord.webp', alt: 'A lowered white Honda Accord in a parking lot' },
  { src: '/experience/baja-team-car-52.webp', alt: 'Working on the number 52 Baja car' },
  {
    src: '/home/gallery-conference-hall.webp',
    alt: 'A crowded conference hall with a speaker walking across the stage',
  },
  { src: '/experience/shpe-ivp-dinner.webp', alt: 'Posing with a large group at a chapter dinner' },
  {
    src: '/projects/data-cool/team-brainstorming.jpeg',
    alt: 'The team brainstorming at the hackathon',
  },
  {
    src: '/hackathons/aws-hackathon.jpeg',
    alt: 'Four teammates in front of the AWS sign at a hackathon',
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
