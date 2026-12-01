import Link from 'next/link';

import { contactLinks } from '@/content/contact';

import FooterGallery from './FooterGallery';

const PAGES = [
  { href: '/', label: 'overview' },
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
  { href: '/education', label: 'education' },
  { href: '/me', label: 'me' },
  { href: '/blog', label: 'writing' },
  { href: '/resources', label: 'resources' },
  { href: '/book', label: 'book a chat' },
] as const;

const ELSEWHERE_IDS = ['github', 'linkedin', 'x', 'email', 'resume'];
const ELSEWHERE = contactLinks.filter((c) => ELSEWHERE_IDS.includes(c.id));

const linkClass =
  'transition-cinematic rounded underline decoration-line underline-offset-4 hover:italic hover:decoration-ink';

/** Two quiet columns — pages and elsewhere — closing every route. */
export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-10 max-w-[110rem] px-[5vw] pb-12 pt-10">
      <div className="grid gap-10 text-sm md:grid-cols-2 md:gap-[5vw]">
        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages" className="text-base font-semibold">
            pages
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
            {PAGES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="footer-elsewhere">
          <h2 id="footer-elsewhere" className="text-base font-semibold">
            find me elsewhere
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
            {ELSEWHERE.map(({ id, label, href }) => {
              const external = href.startsWith('http');
              return (
                <li key={id}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={linkClass}
                  >
                    {label.toLowerCase()}
                    {external ? <span aria-hidden="true"> ↗</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      <FooterGallery />
      <p className="mt-12 text-center text-xs text-muted">built by jossue sarango, 2026</p>
    </footer>
  );
}
