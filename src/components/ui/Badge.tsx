"use client";
import { motion } from "framer-motion";

type BadgeVariant = "verified" | "pending" | "overdue" | "paid" | "info" | "warning" | "success" | "error";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  pulseDot?: boolean;
  className?: string;
  size?: "sm" | "md";
}

const variantStyles: Record<BadgeVariant, { wrapper: string; dot: string }> = {
  verified: {
    wrapper: "bg-secondary-container/25 text-secondary border border-secondary/20",
    dot: "bg-secondary",
  },
  paid: {
    wrapper: "bg-secondary-container/25 text-secondary border border-secondary/20",
    dot: "bg-secondary",
  },
  success: {
    wrapper: "bg-secondary-container/25 text-secondary border border-secondary/20",
    dot: "bg-secondary",
  },
  pending: {
    wrapper: "bg-tertiary-fixed/30 text-on-tertiary-container border border-tertiary-fixed-dim/30",
    dot: "bg-on-tertiary-container",
  },
  warning: {
    wrapper: "bg-accent-container/50 text-on-accent-container border border-accent/20",
    dot: "bg-accent",
  },
  overdue: {
    wrapper: "bg-error-container/25 text-error border border-error/20",
    dot: "bg-error",
  },
  error: {
    wrapper: "bg-error-container/25 text-error border border-error/20",
    dot: "bg-error",
  },
  info: {
    wrapper: "bg-primary-fixed/30 text-primary border border-primary/20",
    dot: "bg-primary",
  },
};

export function Badge({
  variant = "info",
  children,
  dot = false,
  pulseDot = false,
  className = "",
  size = "sm",
}: BadgeProps) {
  const styles = variantStyles[variant];
  const sizeClass = size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wide ${sizeClass} ${styles.wrapper} ${className}`}
    >
      {(dot || pulseDot) && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {pulseDot && (
            <motion.span
              className={`absolute inline-flex h-full w-full rounded-full ${styles.dot} opacity-75`}
              animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          )}
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${styles.dot}`} />
        </span>
      )}
      {children}
    </span>
  );
}
