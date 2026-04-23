type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent)]">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-sm text-[var(--color-ink-soft)] md:text-base">{description}</p> : null}
    </div>
  );
}
