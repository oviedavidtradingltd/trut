import { HTMLAttributes, forwardRef } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverEffect?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, glass = false, hoverEffect = false, className = "", ...props }, ref) => {
    const baseClass = glass 
      ? "glass border border-white/20" 
      : "bg-white border border-outline-variant/20 shadow-sm";
      
    const hoverClass = hoverEffect ? "hover:shadow-xl hover:-translate-y-1 transition-all duration-300" : "";

    return (
      <div
        ref={ref}
        className={`rounded-2xl p-6 ${baseClass} ${hoverClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";
