import Image from 'next/image';

import { LightboxTrigger } from '@/components/features/shared/LightboxTrigger';
import type { LightboxImage } from '@/lib/lightbox-store';

import { Reveal } from './Reveal';

export interface MosaicPhoto extends LightboxImage {
  /** Tailwind aspect-ratio class giving the mosaic its varied rhythm. */
  aspect: string;
}

/** Photo mosaic: varied aspect ratios, grayscale until hover/focus, opens the global lightbox. */
export function PhotoMosaic({ photos }: { photos: MosaicPhoto[] }) {
  const images: LightboxImage[] = photos.map(({ src, alt }) => ({ src, alt }));
  return (
    <ul className="columns-2 gap-3 sm:columns-3 sm:gap-4">
      {photos.map((photo, index) => (
        <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-4">
          <Reveal delay={(index % 3) * 0.08}>
            <LightboxTrigger
              images={images}
              index={index}
              className={`group relative block w-full overflow-hidden rounded-sm bg-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${photo.aspect}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
              />
            </LightboxTrigger>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
