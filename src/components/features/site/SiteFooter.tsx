import Link from 'next/link';

const LINKS = [
  { href: '/blog', label: 'writing' },
  { href: '/resources', label: 'resources' },
  { href: '/book', label: 'book a chat' },
] as const;

/** Quiet footer carrying the secondary routes that don't earn a top-level tab. */
export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-8 text-sm text-muted sm:px-8">
      <p>© {new Date().getFullYear()} Jossue Sarango</p>
      <ul className="flex gap-6">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="rounded transition-colors hover:text-ink">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
