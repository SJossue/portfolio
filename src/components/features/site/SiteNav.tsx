'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { siteConfig } from '@/lib/site';

export const NAV_ITEMS = [
  { href: '/', label: 'overview' },
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
  { href: '/education', label: 'education' },
  { href: '/me', label: 'me' },
] as const;

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Site-wide navigation: wordmark on the left, tabs centered. On the overview
 * the bar floats over the photo columns (light text); everywhere else it sits
 * on paper (ink text).
 */
export default function SiteNav() {
  const pathname = usePathname();
  const overlay = pathname === '/';
  const tone = overlay ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]' : 'text-ink';

  return (
    <header className={`absolute inset-x-0 top-0 z-40 ${tone}`}>
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-0 sm:px-8">
        <Link
          href="/"
          className="justify-self-start rounded text-sm font-medium tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          {siteConfig.name.toLowerCase()}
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
                    className={`relative rounded py-1 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                      active ? 'opacity-100' : 'opacity-60 hover:opacity-100'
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
        <span aria-hidden="true" className="hidden sm:block" />
      </div>
    </header>
  );
}
