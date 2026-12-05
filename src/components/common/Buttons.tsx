import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  className?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  fullWidth?: boolean;
};

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-button px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";

function Shell({
  to,
  href,
  onClick,
  type = "button",
  disabled,
  ariaLabel,
  className,
  children,
}: BaseProps) {
  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel}
        className={className}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={className}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </button>
  );
}

export function PrimaryButton({ className, fullWidth, ...props }: BaseProps) {
  return (
    <Shell
      {...props}
      className={cn(
        base,
        "bg-primary text-primary-foreground hover:bg-primary-hover",
        fullWidth && "w-full",
        className,
      )}
    />
  );
}

export function SecondaryButton({ className, fullWidth, ...props }: BaseProps) {
  return (
    <Shell
      {...props}
      className={cn(
        base,
        "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        fullWidth && "w-full",
        className,
      )}
    />
  );
}

export function TextLink({ className, children, ...props }: BaseProps) {
  return (
    <Shell
      {...props}
      className={cn(
        "group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-primary transition-all duration-200 hover:text-accent-text",
        className,
      )}
    >
      <span className="border-b border-primary/40 pb-0.5 group-hover:border-accent-text">
        {children}
      </span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
        aria-hidden="true"
      />
    </Shell>
  );
}
