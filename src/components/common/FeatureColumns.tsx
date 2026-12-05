import type { ReactNode } from "react";

export type FeatureItem = {
  key: string;
  /** Number or icon shown inside the 44px nude circle. */
  marker: ReactNode;
  title: string;
  description?: string | undefined;
};

const COLUMNS_FOR_COUNT: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

/**
 * Row of features. Desktop: thin nude vertical dividers (or a connecting line when `connect` is set).
 * Phones: stacked with thin nude horizontal dividers.
 */
export function FeatureColumns({
  items,
  connect = false,
}: {
  items: FeatureItem[];
  connect?: boolean;
}) {
  const columns = COLUMNS_FOR_COUNT[items.length] ?? "md:grid-cols-3";
  const lastIndex = items.length - 1;

  return (
    <ul className={`mx-auto mt-6 sm:mt-8 grid max-w-6xl grid-cols-1 ${columns}`}>
      {items.map((item, index) => (
        <li
          key={item.key}
          className={`relative flex flex-col items-center px-6 py-8 text-center md:py-4 ${
            index > 0 ? "border-t border-accent md:border-t-0" : ""
          } ${!connect && index > 0 ? "md:border-l" : ""} ${
            connect && index < lastIndex
              ? "md:after:absolute md:after:left-1/2 md:after:top-[37px] md:after:z-0 md:after:h-px md:after:w-full md:after:bg-accent"
              : ""
          }`}
        >
          <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-accent bg-background font-heading text-base font-semibold text-accent-text">
            {item.marker}
          </span>
          <h3 className="mt-5 font-heading text-[1.4rem] font-semibold leading-tight text-foreground">
            {item.title}
          </h3>
          {item.description ? (
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
