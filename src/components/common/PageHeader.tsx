import { AccentText } from "@/components/common/AccentText";

type PageHeaderProps = {
  eyebrow?: string | undefined;
  title: string;
  description?: string | undefined;
  /** Kept for compatibility. Every header is white in the Soft Luxe style. */
  tone?: "light" | "dark";
  compact?: boolean;
  compactTitle?: boolean;
  /** Kept for compatibility. Titles are always set in the heading face. */
  stylizedTitle?: boolean;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  compact = false,
  compactTitle = false,
}: PageHeaderProps) {
  return (
    <header className="bg-background">
      <div
        className={`container-page text-center ${compact ? "py-10 sm:py-12 lg:py-14" : "py-16 sm:py-20 lg:py-24"}`}
      >
        <div className="mx-auto max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1
            className={`mt-4 font-heading font-semibold leading-[1.05] text-foreground ${
              compactTitle
                ? "text-[2.2rem] sm:text-[2.6rem] lg:text-[3rem]"
                : "text-[2.6rem] sm:text-[3.4rem] lg:text-[3.75rem]"
            }`}
          >
            <AccentText text={title} />
          </h1>
          <span className="mx-auto mt-6 block h-px w-12 bg-accent" aria-hidden="true" />
          {description ? (
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
