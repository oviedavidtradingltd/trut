"use client";
import { InputHTMLAttributes, forwardRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  success?: boolean;
  showPasswordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      success = false,
      showPasswordToggle = false,
      className = "",
      type,
      value,
      defaultValue,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const isPassword = type === "password" || showPasswordToggle;
    const inputType = isPassword && showPassword ? "text" : type;

    const hasValue =
      value !== undefined
        ? String(value).length > 0
        : defaultValue !== undefined
        ? String(defaultValue).length > 0
        : false;

    const isActive = isFocused || hasValue;

    const borderClass = error
      ? "border-error focus:ring-error/20 focus:border-error"
      : success
      ? "border-secondary focus:ring-secondary/20 focus:border-secondary"
      : "border-outline-variant/50 focus:ring-secondary/25 focus:border-secondary";

    return (
      <div className={`flex flex-col gap-1.5 ${className}`}>
        <label
          className={`font-label-sm text-xs font-semibold uppercase tracking-wide transition-colors duration-200 ${
            isFocused
              ? "text-secondary"
              : error
              ? "text-error"
              : "text-on-surface-variant"
          }`}
        >
          {label}
          {props.required && <span className="text-error ml-0.5">*</span>}
        </label>

        <div className="relative group">
          <input
            ref={ref}
            type={inputType}
            value={value}
            defaultValue={defaultValue}
            className={`
              w-full px-4 py-3 bg-white border-2 rounded-xl
              font-body-md text-on-surface placeholder:text-on-surface-variant/40
              focus:outline-none focus:ring-3 transition-all duration-200
              ${isPassword ? "pr-12" : "pr-10"}
              ${borderClass}
              ${error ? "bg-error-container/5" : ""}
              ${success ? "bg-secondary-container/5" : ""}
            `}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />

          {/* Right icons */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {/* Success icon */}
            <AnimatePresence>
              {success && !error && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="material-symbols-outlined text-secondary text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </motion.span>
              )}
            </AnimatePresence>

            {/* Error icon */}
            <AnimatePresence>
              {error && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="material-symbols-outlined text-error text-lg"
                >
                  error
                </motion.span>
              )}
            </AnimatePresence>

            {/* Password toggle */}
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-on-surface-variant hover:text-primary transition-colors ml-1 p-0.5 rounded"
                tabIndex={-1}
              >
                <span className="material-symbols-outlined text-lg">
                  {showPassword ? "visibility_off" : "visibility"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Error / hint messages */}
        <AnimatePresence mode="wait">
          {error ? (
            <motion.span
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-error font-medium flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-xs">error</span>
              {error}
            </motion.span>
          ) : hint ? (
            <motion.span
              key="hint"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-on-surface-variant/70"
            >
              {hint}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";
