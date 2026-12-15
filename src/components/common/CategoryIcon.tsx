import { Link } from "react-router-dom";

export const MONOGRAM_SRC = "/brand/jenwear-monogram-black.png";

/**
 * A round category: a photo (or the monogram, or the first letter when there is no photo),
 * with its name underneath. Selected: a nude ring with a small white gap. Others: a hairline ring,
 * which turns nude on hover.
 *
 * Give `to` to render a link (homepage). Otherwise it is a toggle button with aria-pressed (shop).
 * `size` "shop" is 68px on phones and 88px on desktop; "home" is 100px.
 */
export function CategoryIcon({
  name,
  label,
  image,
  monogram = false,
  selected = false,
  onSelect,
  to,
  size = "shop",
}: {
  name: string;
  label?: string;
  image?: string | undefined;
  monogram?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  to?: string;
  size?: "shop" | "home";
}) {
  const initial = name.trim().charAt(0).toUpperCase();
  const circleSize =
    size === "home"
      ? "h-[100px] w-[100px]"
      : "h-[68px] w-[68px] sm:h-[88px] sm:w-[88px]";
  const ring = selected
    ? "ring-2 ring-nude ring-offset-2 ring-offset-background"
    : "ring-1 ring-hairline group-hover:ring-nude";
  const caption = label ?? name;

  const content = (
    <>
      <span
        className={`flex items-center justify-center overflow-hidden rounded-full transition-shadow duration-200 ${circleSize} ${ring}`}
      >
        {monogram ? (
          <span className="flex h-full w-full items-center justify-center rounded-full border border-accent bg-background">
            <img src={MONOGRAM_SRC} alt="" className="h-[52%] w-auto" />
          </span>
        ) : image ? (
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-placeholder font-heading text-2xl font-semibold text-foreground sm:text-[2rem]">
            {initial}
          </span>
        )}
      </span>
      <span
        className={`text-center text-[12px] uppercase tracking-[0.1em] ${
          selected ? "font-bold text-foreground" : "font-medium text-muted-foreground"
        }`}
      >
        {caption}
      </span>
    </>
  );

  const base =
    "group flex shrink-0 snap-start flex-col items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

  if (to) {
    return (
      <Link
        to={to}
        aria-current={selected ? "page" : undefined}
        className={`${base} ${size === "home" ? "w-[112px]" : "w-[72px] sm:w-[104px]"}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`${base} w-[72px] sm:w-[104px]`}
    >
      {content}
    </button>
  );
}
