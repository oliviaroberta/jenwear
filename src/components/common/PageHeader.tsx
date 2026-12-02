type PageHeaderProps = {
  eyebrow?: string | undefined;
  title: string;
  description?: string | undefined;
  tone?: "light" | "dark";
  compact?: boolean;
  compactTitle?: boolean;
  stylizedTitle?: boolean;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  compact = false,
  compactTitle = false,
  stylizedTitle = false,
}: PageHeaderProps) {
  return (
    <header
      className={`border-b border-border ${tone === "light" ? "bg-surface/60" : "bg-background"}`}
    >
      <div
        className={`container-page ${compact ? "py-8 sm:py-9 lg:py-10" : "py-16 sm:py-20 lg:py-24"}`}
      >
        <div className="max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1
            className={`mt-4 text-foreground ${
              stylizedTitle
                ? "font-heading italic leading-[0.96] tracking-[0.01em]"
                : "leading-[1.1]"
            } ${
              compactTitle
                ? "text-[1.9rem] sm:text-[2.3rem] lg:text-[2.8rem]"
                : "text-4xl sm:text-5xl lg:text-6xl"
            }`}
          >
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
