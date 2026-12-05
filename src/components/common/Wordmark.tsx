import { Link } from "react-router-dom";
import { businessConfig } from "@/business";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  /** dark: black monogram and text, for white backgrounds. light: white, for dark backgrounds. */
  variant?: "dark" | "light";
  /** Sets the font size. The monogram scales with it. */
  size?: "sm" | "md" | "lg";
  /** Wrap in a link to the homepage (default true). */
  asLink?: boolean;
  className?: string;
};

const FONT_SIZE = {
  sm: "text-[22px]",
  md: "text-[32px]",
  lg: "text-[44px]",
} as const;

/*
 * Monogram geometry, measured from public/brand/jenwear-monogram-*.png (trimmed to the artwork):
 * - aspect ratio (width / height) 0.697
 * - the stem's straight part ends (the baseline) at 74.2% of the height; the hook dips below it.
 * - Cormorant Garamond cap height is about 0.63em.
 * So the monogram is 0.63 / 0.742 ≈ 0.85em tall, and is lowered by the 25.8% below the baseline (0.22em)
 * so the stem sits on the baseline and the top of the J reaches the cap height.
 */
const MONOGRAM_HEIGHT = "h-[0.85em]";
const MONOGRAM_DROP = "top-[0.22em]";

export function Wordmark({
  variant = "dark",
  size = "md",
  asLink = true,
  className,
}: WordmarkProps) {
  const isLight = variant === "light";
  const monogram = isLight
    ? "/brand/jenwear-monogram-white.png"
    : "/brand/jenwear-monogram-black.png";

  const content = (
    <>
      <img
        src={monogram}
        alt=""
        aria-hidden="true"
        className={cn("relative w-auto max-w-none", MONOGRAM_HEIGHT, MONOGRAM_DROP)}
      />
      {/* 0.3em gap = the letter-spacing, so the E starts just after the cross bar. */}
      <span
        aria-hidden="true"
        className="-mr-[0.3em] ml-[0.3em] whitespace-nowrap"
      >
        ENWEAR
      </span>
    </>
  );

  const classes = cn(
    "inline-flex items-baseline font-heading font-semibold uppercase leading-none tracking-[0.3em]",
    FONT_SIZE[size],
    isLight ? "text-footer-foreground" : "text-foreground",
    className,
  );

  if (asLink) {
    return (
      <Link
        to="/"
        aria-label={businessConfig.businessName}
        className={cn(classes, "transition-opacity duration-200 hover:opacity-80")}
      >
        {content}
      </Link>
    );
  }

  return (
    <span role="img" aria-label={businessConfig.businessName} className={classes}>
      {content}
    </span>
  );
}
