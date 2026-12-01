import Image from 'next/image';

import BannerReveal from './BannerReveal';

interface PageBannerProps {
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
  /** CSS object-position for the photo crop. */
  position?: string;
  priority?: boolean;
}

/** Full-bleed photo band with a centered serif title; owns the page's single h1. */
export default function PageBanner({
  image,
  alt,
  title,
  subtitle,
  position,
  priority = true,
}: PageBannerProps) {
  return (
    <header className="pt-[4.5rem] sm:pt-[5rem]">
      <div className="relative h-[34vh] min-h-[260px] w-full overflow-hidden bg-line sm:h-[40vh] sm:max-h-[420px]">
        <BannerReveal>
          <Image
            src={image}
            alt={alt}
            fill
            sizes="100vw"
            priority={priority}
            className="object-cover"
            style={position ? { objectPosition: position } : undefined}
          />
        </BannerReveal>
        <div
          aria-hidden
          className="from-paper/70 pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent"
        />
      </div>
      <div className="mx-auto max-w-3xl px-5 pb-10 pt-10 text-center sm:px-8 sm:pt-12">
        <h1 className="font-serif text-5xl font-normal tracking-tight text-ink sm:text-6xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 font-serif text-xl text-muted sm:text-2xl">{subtitle}</p>
        ) : null}
      </div>
    </header>
  );
}
