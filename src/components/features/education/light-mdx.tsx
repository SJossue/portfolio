import type { ComponentProps } from 'react';

/** Light, editorial MDX map for research bodies. The title is shown by the card, so h1 is dropped. */
export const lightMdxComponents = {
  h1: () => null,
  h2: (props: ComponentProps<'h2'>) => (
    <h3 className="mt-8 text-lg font-semibold tracking-tight text-ink" {...props} />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h4 className="mt-6 text-base font-semibold text-ink" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => <p className="mt-4 leading-relaxed text-muted" {...props} />,
  a: ({ href = '', ...props }: ComponentProps<'a'>) => {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="text-accent underline underline-offset-2"
        {...props}
      />
    );
  },
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="mt-4 list-disc space-y-1.5 pl-6 text-muted" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="mt-4 list-decimal space-y-1.5 pl-6 text-muted" {...props} />
  ),
  li: (props: ComponentProps<'li'>) => <li className="leading-relaxed" {...props} />,
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote className="mt-6 border-l-2 border-line pl-4 italic text-muted" {...props} />
  ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
};
