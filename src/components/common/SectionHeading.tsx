import { cn } from "@/lib/utils";
import { AccentText } from "@/components/common/AccentText";

type SectionHeadingProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Headings are always centred in the Soft Luxe style. Kept for compatibility. */
  align?: "left" | "center";
  className?: string;
  as?: "h2" | "h3";
};

/** Centred heading with a thin nude line on each side: line - heading - line. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      {title ? (
        <div className="mt-2.5 flex items-center gap-5 sm:gap-8">
          <span className="h-px flex-1 bg-accent" aria-hidden="true" />
          <Tag className="font-heading text-[2rem] font-semibold leading-tight text-foreground sm:text-[2.5rem]">
            <AccentText text={title} />
          </Tag>
          <span className="h-px flex-1 bg-accent" aria-hidden="true" />
        </div>
      ) : null}
      {description ? (
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
