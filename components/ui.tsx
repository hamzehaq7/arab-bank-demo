import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const buttonBase =
  "press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium select-none disabled:cursor-not-allowed disabled:opacity-60";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_1px_2px_rgb(16_24_40/0.12)] hover:bg-brand-hover",
  secondary:
    "bg-surface text-ink-2 border border-line shadow-[0_1px_2px_rgb(16_24_40/0.05)] hover:bg-canvas hover:text-ink hover:border-[#d0d5dd]",
  ghost: "text-muted hover:text-ink hover:bg-line-soft",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-[15px]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className = "",
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`;
}

export type Tone = "success" | "warning" | "danger" | "neutral" | "brand";

const badgeTones: Record<Tone, { badge: string; dot: string }> = {
  success: { badge: "bg-success-soft text-success ring-success-line", dot: "bg-success" },
  warning: { badge: "bg-warning-soft text-warning ring-warning-line", dot: "bg-warning" },
  danger: { badge: "bg-danger-soft text-danger ring-danger-line", dot: "bg-danger" },
  neutral: { badge: "bg-line-soft text-ink-2 ring-line", dot: "bg-subtle" },
  brand: { badge: "bg-brand-soft text-brand ring-[#c7d2fe]", dot: "bg-brand" },
};

export function Badge({
  tone = "neutral",
  dot = true,
  children,
  className = "",
}: {
  tone?: Tone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const t = badgeTones[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${t.badge} ${className}`}
    >
      {dot && <span aria-hidden className={`size-1.5 rounded-full ${t.dot}`} />}
      {children}
    </span>
  );
}

export function Card({
  title,
  description,
  action,
  children,
  className = "",
  bodyClassName = "p-5",
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-line bg-surface shadow-[var(--shadow-card)] ${className}`}
    >
      {(title || action) && (
        <header className="flex items-start justify-between gap-4 border-b border-line-soft px-5 py-4">
          <div className="min-w-0">
            {title && <h2 className="text-[15px] font-semibold text-ink">{title}</h2>}
            {description && <p className="mt-0.5 text-[13px] text-muted">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function decisionTone(recommendation: string): Tone {
  if (recommendation === "APPROVE" || recommendation === "APPROVED") return "success";
  if (recommendation === "REVIEW") return "warning";
  return "danger";
}

export function decisionLabel(recommendation: string) {
  switch (recommendation) {
    case "APPROVE":
    case "APPROVED":
      return "Approved";
    case "REVIEW":
      return "Manual Review";
    default:
      return "Declined";
  }
}
