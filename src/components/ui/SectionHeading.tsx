type Props = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
};

/** `tone` indica o fundo da seção em que o título está. */
export function SectionHeading({ id, eyebrow, title, description, tone = "dark" }: Props) {
  const dark = tone === "dark";

  return (
    <div className="max-w-2xl">
      <p
        className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] ${dark ? "text-brand-light" : "text-brand-strong"}`}
      >
        <span aria-hidden="true" className="h-0.5 w-8 bg-current" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 font-display text-4xl font-bold uppercase italic leading-[0.95] text-balance sm:text-5xl ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-silver" : "text-slate-700"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
