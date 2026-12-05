import { Minus, Plus } from "lucide-react";

type QuantitySelectorProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
  max?: number;
  label: string;
  compact?: boolean;
};

export function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  min = 1,
  max = 99,
  label,
  compact = false,
}: QuantitySelectorProps) {
  return (
    <div
      className={`inline-flex items-center rounded-none border border-border bg-background p-1 ${compact ? "" : "shadow-card/20"}`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= min}
        className="inline-flex h-9 w-9 items-center justify-center rounded-none text-foreground transition-colors hover:bg-secondary"
        aria-label={`Decrease quantity of ${label}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-10 text-center text-sm font-semibold text-foreground">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={value >= max}
        className="inline-flex h-9 w-9 items-center justify-center rounded-none text-foreground transition-colors hover:bg-secondary"
        aria-label={`Increase quantity of ${label}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
