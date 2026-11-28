type Section = { title: string; body: string };

type Props = {
  title: string;
  draftNotice: string;
  sections: readonly Section[];
};

export function LegalPage({ title, draftNotice, sections }: Props) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">{title}</h1>
      <p
        role="note"
        className="mt-4 rounded-lg border border-warn/50 bg-warn/10 px-4 py-3 text-sm text-text"
      >
        {draftNotice}
      </p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title} aria-labelledby={`h-${section.title}`}>
            <h2 id={`h-${section.title}`} className="text-xl font-semibold text-text">
              {section.title}
            </h2>
            <p className="mt-2 leading-relaxed text-text-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
