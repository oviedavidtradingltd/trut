import { InputHTMLAttributes, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className={`flex flex-col gap-1.5 ${className}`}>
        <label className="font-label-sm text-label-sm text-on-surface-variant">
          {label}
        </label>
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 bg-white border rounded-md font-body-md text-on-surface
            focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary
            transition-all duration-200
            ${error ? 'border-error ring-error/20' : 'border-outline-variant/50'}
          `}
          {...props}
        />
        {error && <span className="text-xs text-error mt-1">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
