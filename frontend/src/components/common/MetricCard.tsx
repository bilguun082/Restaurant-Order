import React from "react";

export interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  variant?: "neutral" | "success" | "warning";
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  icon,
  variant = "neutral",
}) => {
  const borderStyles = {
    neutral: "border-subtle",
    success: "border-emerald-500/30",
    warning: "border-brand-500/30",
  };

  const labelStyles = {
    neutral: "text-ink-muted",
    success: "text-emerald-600",
    warning: "text-brand-600",
  };

  const valueStyles = {
    neutral: "text-ink",
    success: "text-emerald-600",
    warning: "text-brand-600",
  };

  return (
    <div
      className={`bg-surface p-4 rounded-2xl border ${borderStyles[variant]} shadow-sm flex items-center justify-between transition hover:shadow-md`}
    >
      <div>
        <span
          className={`text-xs font-semibold uppercase tracking-wider block ${labelStyles[variant]}`}
        >
          {label}
        </span>
        <p className={`text-2xl font-black mt-1 tabular-nums ${valueStyles[variant]}`}>
          {value}
        </p>
      </div>
      <div className="w-10 h-10 rounded-xl bg-surface-muted flex items-center justify-center">
        {icon}
      </div>
    </div>
  );
};

export default MetricCard;
