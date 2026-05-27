"use client";
import { HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverEffect?: boolean;
  gradient?: boolean;
  glow?: boolean;
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      glass = false,
      hoverEffect = false,
      gradient = false,
      glow = false,
      size = "md",
      animate = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const baseClass = glass
      ? "glass border border-white/20 shadow-lg"
      : gradient
      ? "bg-white border-0 shadow-card"
      : "bg-white border border-outline-variant/20 shadow-card";

    const hoverClass = hoverEffect
      ? "hover:shadow-card-hover hover:-translate-y-1.5 cursor-pointer transition-premium"
      : "transition-shadow duration-300";

    const glowClass = glow ? "animate-glow-pulse" : "";

    const sizeClass = {
      sm: "rounded-xl p-4",
      md: "rounded-2xl p-6",
      lg: "rounded-3xl p-8",
    }[size];

    const classes = [baseClass, hoverClass, glowClass, sizeClass, className]
      .filter(Boolean)
      .join(" ");

    if (gradient) {
      return (
        <div className={`gradient-border ${sizeClass} ${hoverClass} ${glowClass} ${className}`} ref={ref} {...props}>
          {children}
        </div>
      );
    }

    if (animate) {
      return (
        <motion.div
          ref={ref as React.Ref<HTMLDivElement>}
          className={classes}
          whileHover={hoverEffect ? { y: -6, boxShadow: "0 12px 40px rgba(0,53,39,0.12)" } : {}}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          {...(props as object)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
