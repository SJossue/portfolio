import type { ComponentProps } from 'react';

/**
 * Element → styled-component map handed to `<MDXRemote>` so post bodies render
 * in the site's voice (Space Grotesk body, mono code, accent links) without a
 * typography plugin. Syntax tokens are colored by the highlight.js theme
 * imported in the blog layout; here we only style the containers.
 */

export const mdxComponents = {
  h1: (props: ComponentProps<'h1'>) => (
    <h1 className="mt-10 text-3xl font-bold tracking-tight text-ink first:mt-0" {...props} />
  ),
  h2: (props: ComponentProps<'h2'>) => (
    <h2
      className="mt-10 border-t border-line pt-8 text-2xl font-bold tracking-tight text-ink"
      {...props}
    />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="mt-8 text-xl font-semibold text-ink" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => <p className="text-ink/80 mt-4 leading-relaxed" {...props} />,
  a: ({ href = '', ...props }: ComponentProps<'a'>) => {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="font-medium text-accent underline underline-offset-2 transition-opacity hover:opacity-80"
        {...props}
      />
    );
  },
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="text-ink/80 mt-4 list-disc space-y-1.5 pl-6" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="text-ink/80 mt-4 list-decimal space-y-1.5 pl-6" {...props} />
  ),
  li: (props: ComponentProps<'li'>) => <li className="leading-relaxed" {...props} />,
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote className="mt-6 border-l-2 border-accent pl-4 italic text-muted" {...props} />
  ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
  code: (props: ComponentProps<'code'>) => (
    <code className="bg-ink/5 rounded px-1.5 py-0.5 font-mono text-[0.85em] text-ink" {...props} />
  ),
  pre: (props: ComponentProps<'pre'>) => (
    <pre
      className="bg-ink/[0.03] mt-6 overflow-x-auto rounded-xl border border-line p-4 text-sm leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-line" />,
  table: (props: ComponentProps<'table'>) => (
    <div className="mt-6 overflow-x-auto">
      <table className="text-ink/80 w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentProps<'th'>) => (
    <th className="border border-line px-3 py-2 text-left font-semibold text-ink" {...props} />
  ),
  td: (props: ComponentProps<'td'>) => <td className="border border-line px-3 py-2" {...props} />,
};
