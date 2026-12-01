import type { EducationData } from '@/content/education';

const label = 'font-mono text-xs uppercase tracking-widest text-muted';

export default function EducationSummary({ data }: { data: EducationData }) {
  const facts = [
    { term: 'degree', value: data.degree },
    data.minor ? { term: 'minor', value: data.minor } : null,
    data.gradTerm ? { term: 'graduating', value: data.gradTerm } : null,
    data.gpa ? { term: 'gpa', value: data.gpa } : null,
  ].filter((f): f is { term: string; value: string } => f !== null);

  return (
    <header>
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{data.school}</h2>
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.term}>
            <dt className={label}>{f.term}</dt>
            <dd className="mt-1 text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
