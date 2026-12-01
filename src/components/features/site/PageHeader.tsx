interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

/** Centered serif title and subtitle that open a tab; owns the page's single h1. */
export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-3xl px-5 pb-10 pt-28 text-center sm:px-8 sm:pt-32">
      <h1 className="font-serif text-5xl font-normal tracking-tight text-ink sm:text-6xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-3 font-serif text-xl text-muted sm:text-2xl">{subtitle}</p>
      ) : null}
    </header>
  );
}
