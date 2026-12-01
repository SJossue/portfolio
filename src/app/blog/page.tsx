import type { Metadata } from 'next';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';

import { getAllPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes from Jossue Sarango on building across hardware, software, and applied AI — process, teardowns, and lessons from the workshop.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog — Jossue Sarango',
    description: 'Notes on building across hardware, software, and applied AI.',
    url: '/blog',
  },
};

const eyebrow = 'font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted';

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 pb-24 pt-24 sm:pt-28">
      <header>
        <p className={eyebrow}>Writing</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">The Blog</h1>
        <p className="mt-3 max-w-prose text-muted">
          Notes from the workshop — building across hardware, software, and applied AI.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-12 text-muted">No posts yet — check back soon.</p>
      ) : (
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block py-7 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <time dateTime={post.date}>{format(parseISO(post.date), 'MMM d, yyyy')}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-ink group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                {post.tags.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
