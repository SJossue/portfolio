'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import ChatLauncher from '@/components/features/chat/ChatLauncher';
import { siteConfig } from '@/lib/site';

export const NAV_ITEMS = [
  { href: '/', label: 'overview' },
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
  { href: '/research', label: 'research' },
] as const;

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Site-wide navigation, fixed to the top so every tab stays one click away on
 * long pages: wordmark left, tabs centered. On the overview the bar floats over
 * the photo columns (light text) until the visitor scrolls past them; everywhere
 * else it sits on frosted paper (ink text).
 */
export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const onOverview = pathname === '/';

  useEffect(() => {
    // The overview hero shrinks to 60% of the viewport, so the bar takes over once its bottom edge passes the nav.
    const threshold = () => (onOverview ? window.innerHeight * 0.6 - 80 : 8);
    const update = () => setScrolled(window.scrollY > threshold());
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [onOverview]);

  const overlay = onOverview && !scrolled;
  const tone = overlay ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]' : 'text-ink';
  const surface = scrolled || !onOverview ? 'bg-paper/95 backdrop-blur-lg' : '';
  const slide = onOverview && scrolled ? 'nav-slide-in' : '';
  const edge = scrolled ? 'border-b border-line' : 'border-b border-transparent';

  return (
    <header
      data-site-nav
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${tone} ${surface} ${edge} ${slide}`}
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-0 sm:px-8 sm:py-4">
        <Link
          href="/"
          className="transition-cinematic justify-self-start rounded text-sm font-medium tracking-tight hover:italic focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 text-[13px] sm:gap-7 sm:text-sm">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`transition-cinematic relative rounded py-1 hover:italic focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                      active ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {active ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -left-3 top-1/2 hidden h-1 w-1 -translate-y-1/2 rounded-full bg-current sm:block"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current sm:hidden"
                        />
                      </>
                    ) : null}
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="absolute right-4 top-2 sm:static sm:-my-2 sm:justify-self-end">
          <ChatLauncher />
        </div>
      </div>
    </header>
  );
}
