import React from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "danger" | "success" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}) => {
  const variantStyles: Record<ButtonVariant, string> = {
    primary: "bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-600/20 border-transparent",
    secondary: "bg-ink hover:opacity-90 text-surface shadow-sm border-transparent",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-sm border-transparent",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20 border-transparent",
    outline: "bg-surface hover:bg-surface-muted text-ink border-subtle shadow-sm",
    ghost: "bg-transparent hover:bg-surface-muted text-ink-muted hover:text-ink border-transparent",
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-xs font-semibold rounded-lg gap-1.5",
    md: "px-4 py-2 text-xs font-bold rounded-xl gap-2",
    lg: "px-5 py-2.5 text-sm font-bold rounded-xl gap-2",
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center border font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
};

export default Button;
