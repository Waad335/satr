import Link from "next/link";

type Props = {
  title: string;
  body: string;
  href?: string;
  comingSoonLabel?: string;
  headingLevel?: 2 | 3;
};

/**
 * A feature entry point. When href is missing (feature not built yet), the card is shown as
 * informational with a text label, never as a dead link or a disabled-looking button.
 */
export function FeatureCard({ title, body, href, comingSoonLabel, headingLevel = 3 }: Props) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const content = (
    <>
      <Heading className="text-lg font-semibold text-text">{title}</Heading>
      <p className="mt-2 leading-relaxed text-text-muted">{body}</p>
    </>
  );

  const base =
    "flex h-full flex-col rounded-2xl border border-border bg-surface/70 p-6 shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset] backdrop-blur";

  if (href) {
    return (
      <Link
        href={href}
        className={`${base} transition-colors hover:border-accent hover:bg-surface-raised focus-visible:border-accent`}
      >
        {content}
        <span aria-hidden="true" className="mt-auto pt-4 text-sm font-semibold text-accent">
          →
        </span>
      </Link>
    );
  }

  return (
    <div className={base}>
      {content}
      {comingSoonLabel ? (
        <span className="mt-auto inline-flex w-fit items-center rounded-full border border-warn/50 px-3 py-1 pt-1 text-xs font-semibold text-warn">
          {comingSoonLabel}
        </span>
      ) : null}
    </div>
  );
}
