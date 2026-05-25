"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "size"> {
  variant?: "primary" | "secondary" | "tertiary" | "glass";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", size = "md", className = "", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-label-md rounded-xl transition-all";
    
    const variants = {
      primary: "bg-primary text-on-primary hover:opacity-90 hover:shadow-lg",
      secondary: "bg-transparent border border-primary text-primary hover:bg-primary/5",
      tertiary: "bg-transparent text-secondary hover:bg-secondary/5",
      glass: "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20"
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3",
      lg: "px-8 py-4 font-headline-sm",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.95 }}
        whileHover={{ y: -2 }}
        className={classes}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
