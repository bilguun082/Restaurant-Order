import React from "react";

export type BadgeVariant = "success" | "warning" | "info" | "danger" | "neutral";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  size = "md",
  dot = false,
  className = "",
}) => {
  const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
    success: {
      container: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25",
      dot: "bg-emerald-500",
    },
    warning: {
      container: "bg-amber-500/15 text-amber-600 border-amber-500/30",
      dot: "bg-amber-500",
    },
    info: {
      container: "bg-blue-500/10 text-blue-600 border-blue-500/25",
      dot: "bg-blue-500",
    },
    danger: {
      container: "bg-rose-500/10 text-rose-600 border-rose-500/25",
      dot: "bg-rose-500",
    },
    neutral: {
      container: "bg-surface-muted text-ink-muted border-subtle",
      dot: "bg-ink-muted",
    },
  };

  const sizeStyles = size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider rounded-full border ${variantStyles[variant].container} ${sizeStyles} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${variantStyles[variant].dot}`} />}
      {children}
    </span>
  );
};

export default Badge;
