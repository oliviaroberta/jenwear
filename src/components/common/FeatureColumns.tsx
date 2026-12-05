import type { ReactNode } from "react";

export type FeatureItem = {
  key: string;
  /** Number or icon shown inside the nude circle. */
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
 * Row of features. Desktop and tablet: thin nude vertical dividers (or a connecting line when `connect` is set).
 * Phones: a 2 x 2 grid with one thin vertical line between the columns and one horizontal line between the rows.
 * The connecting line is only drawn on desktop.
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
    <ul
      className={`mx-auto mt-6 grid max-w-6xl grid-cols-1 max-sm:grid-cols-2 sm:mt-8 ${columns}`}
    >
      {items.map((item, index) => {
        const isRightColumn = index % 2 === 1;
        const isSecondRow = index >= 2;

        return (
          <li
            key={item.key}
            className={`relative flex flex-col items-center px-6 py-8 text-center md:py-4 max-sm:px-3 max-sm:py-5 ${
              isSecondRow ? "border-t border-accent md:border-t-0" : ""
            } ${isRightColumn ? "border-accent max-sm:border-l" : ""} ${
              !connect && index > 0 ? "md:border-l" : ""
            } ${
              connect && index < lastIndex
                ? "md:after:absolute md:after:left-1/2 md:after:top-[37px] md:after:z-0 md:after:h-px md:after:w-full md:after:bg-accent"
                : ""
            }`}
          >
            <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-accent bg-background font-heading text-base font-semibold text-accent-text max-sm:h-9 max-sm:w-9">
              {item.marker}
            </span>
            <h3 className="mt-5 font-heading text-[1.4rem] font-semibold leading-tight text-foreground max-sm:mt-3 max-sm:text-[18px]">
              {item.title}
            </h3>
            {item.description ? (
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground max-sm:mt-2 max-sm:text-[13px]">
                {item.description}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
