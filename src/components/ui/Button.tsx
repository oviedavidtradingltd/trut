"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef, useState } from "react";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "size"> {
  variant?: "primary" | "secondary" | "tertiary" | "glass" | "accent" | "ghost" | "danger";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  shimmer?: boolean;
  icon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      shimmer = false,
      className = "",
      disabled,
      icon,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-premium cursor-pointer select-none relative overflow-hidden";

    const variants: Record<string, string> = {
      primary:
        "bg-primary text-on-primary hover:bg-primary/90 shadow-sm hover:shadow-md hover:shadow-primary/20",
      secondary:
        "bg-transparent border-2 border-primary text-primary hover:bg-primary/5 hover:border-primary/80",
      tertiary: "bg-transparent text-secondary hover:bg-secondary/8 hover:text-secondary",
      glass:
        "bg-white/12 backdrop-blur-md text-white border border-white/25 hover:bg-white/22 hover:border-white/40",
      accent:
        "bg-accent text-on-accent hover:bg-accent/90 shadow-sm hover:shadow-md hover:shadow-accent/25",
      ghost:
        "bg-transparent text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors",
      danger: "bg-error text-on-error hover:bg-error/90 shadow-sm hover:shadow-md hover:shadow-error/20",
    };

    const sizes: Record<string, string> = {
      xs: "px-3 py-1.5 text-xs",
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
      xl: "px-10 py-5 text-lg",
    };

    const isDisabled = disabled || loading;
    const classes = [
      baseStyles,
      variants[variant],
      sizes[size],
      shimmer && variant === "primary" ? "btn-shimmer" : "",
      isDisabled ? "opacity-60 cursor-not-allowed" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <motion.button
        ref={ref}
        whileTap={isDisabled ? {} : { scale: 0.96 }}
        whileHover={isDisabled ? {} : { y: -1.5, scale: 1.005 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={classes}
        disabled={isDisabled}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin w-4 h-4 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Loading…</span>
          </>
        ) : (
          <>
            {icon && <span className="shrink-0">{icon}</span>}
            {children}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
