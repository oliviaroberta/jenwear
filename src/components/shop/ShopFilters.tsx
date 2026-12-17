import type { ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import type { PriceRange } from "@/lib/shop-filters";
import { normalizeSize } from "@/lib/shop-filters";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A collapsible filter group. Open by default; the summary is the button that opens and closes it. */
function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-accent py-5 first:border-t-0 first:pt-0">
      <summary
        className={`flex cursor-pointer list-none items-center justify-between py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-foreground [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        {title}
        <ChevronDown
          className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

const squareButton = (selected: boolean) =>
  `inline-flex min-h-11 min-w-11 items-center justify-center border px-3 text-[13px] transition-colors duration-200 ${
    selected
      ? "border-primary bg-primary text-primary-foreground"
      : "border-accent bg-background text-foreground hover:border-primary"
  } ${focusRing}`;

export type FilterSidebarProps = {
  /** Category names with the number of pieces in each (other filters applied). */
  categories: { name: string; count: number }[];
  totalCount: number;
  /** "" when all categories are shown. */
  activeCategory: string;
  sizes: string[];
  selectedSizes: string[];
  /** Shades in the products in view (beauty). The group is hidden when there are none. */
  shades: { name: string; colour: string }[];
  selectedShades: string[];
  priceRanges: PriceRange[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  onSale: boolean;
  hasActive: boolean;
  onChange: (changes: Record<string, string | null>, replace?: boolean) => void;
  onClearAll: () => void;
};

/** Desktop shop sidebar. Every control writes to the URL, so filtering is instant and shareable. */
export function FilterSidebar({
  sizes,
  selectedSizes,
  shades,
  selectedShades,
  priceRanges,
  min,
  max,
  inStock,
  onSale,
  hasActive,
  onChange,
  onClearAll,
}: FilterSidebarProps) {
  const toggleShade = (name: string) => {
    const next = selectedShades.includes(name)
      ? selectedShades.filter((item) => item !== name)
      : [...selectedShades, name];
    onChange({ shade: next.length ? next.join(",") : null });
  };

  const toggleSize = (size: string) => {
    const next = selectedSizes.includes(size)
      ? selectedSizes.filter((item) => item !== size)
      : [...selectedSizes, size];
    onChange({ size: next.length ? next.join(",") : null });
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 pb-4">
        <h2 className="font-heading text-2xl font-semibold text-foreground">Filter</h2>
        {hasActive ? (
          <button
            type="button"
            onClick={onClearAll}
            className={`text-[13px] font-medium text-foreground underline underline-offset-4 hover:text-accent-text ${focusRing}`}
          >
            Clear all
          </button>
        ) : null}
      </div>

      <div>
        {sizes.length > 0 ? (
          <FilterGroup title="Size">
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => {
                const selected = selectedSizes.includes(normalizeSize(size));
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={selected}
                    aria-label={`Size ${size}`}
                    onClick={() => toggleSize(normalizeSize(size))}
                    className={squareButton(selected)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </FilterGroup>
        ) : null}

        {shades.length > 0 ? (
          <FilterGroup title="Shade">
            <div className="flex flex-wrap gap-2">
              {shades.map((shade) => {
                const selected = selectedShades.includes(shade.name);
                return (
                  <button
                    key={shade.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleShade(shade.name)}
                    className={`inline-flex min-h-10 items-center gap-2 border px-3 text-[13px] transition-colors duration-200 ${focusRing} ${
                      selected
                        ? "border-foreground bg-foreground text-background"
                        : "border-input bg-background text-foreground hover:border-foreground"
                    }`}
                  >
                    {shade.colour ? (
                      <span
                        aria-hidden="true"
                        className="block h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: shade.colour }}
                      />
                    ) : null}
                    {shade.name}
                  </button>
                );
              })}
            </div>
          </FilterGroup>
        ) : null}

        <FilterGroup title="Price (GH₵)">
          {priceRanges.length > 0 ? (
            <div className="mb-4 flex flex-wrap gap-2">
              {priceRanges.map((range) => {
                const selected = min === range.min && max === range.max;
                return (
                  <button
                    key={range.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onChange({
                        min: range.min === null ? null : String(range.min),
                        max: range.max === null ? null : String(range.max),
                      })
                    }
                    className={squareButton(selected)}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Minimum
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={min ?? ""}
                placeholder="0"
                aria-label="Minimum price in cedis"
                onChange={(event) => onChange({ min: event.target.value || null }, true)}
                className={`h-11 w-full border border-input bg-background px-3 text-[14px] normal-case tracking-normal text-foreground ${focusRing}`}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Maximum
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={max ?? ""}
                placeholder="Any"
                aria-label="Maximum price in cedis"
                onChange={(event) => onChange({ max: event.target.value || null }, true)}
                className={`h-11 w-full border border-input bg-background px-3 text-[14px] normal-case tracking-normal text-foreground ${focusRing}`}
              />
            </label>
          </div>
        </FilterGroup>

        <FilterGroup title="Availability">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[14px] text-foreground">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(event) => onChange({ instock: event.target.checked ? "1" : null })}
              className={`h-4 w-4 accent-primary ${focusRing}`}
            />
            In stock only
          </label>
        </FilterGroup>

        <FilterGroup title="Offers">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[14px] text-foreground">
            <input
              type="checkbox"
              checked={onSale}
              onChange={(event) => onChange({ sale: event.target.checked ? "1" : null })}
              className={`h-4 w-4 accent-primary ${focusRing}`}
            />
            On sale
          </label>
        </FilterGroup>
      </div>
    </div>
  );
}

export type FilterChip = { key: string; label: string; onRemove: () => void };

/** Active filters as small removable chips: white, 1px nude border, with an × to remove each. */
export function ActiveChips({ chips }: { chips: FilterChip[] }) {
  if (chips.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Remove filter: ${chip.label}`}
            className={`inline-flex min-h-9 items-center gap-2 border border-accent bg-background px-3 py-1.5 text-[12px] uppercase tracking-[0.08em] text-foreground transition-colors duration-200 hover:border-primary ${focusRing}`}
          >
            {chip.label}
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
