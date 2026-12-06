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
    neutral: "border-slate-200",
    success: "border-emerald-100",
    warning: "border-amber-100",
  };

  const labelStyles = {
    neutral: "text-slate-400",
    success: "text-emerald-600",
    warning: "text-amber-600",
  };

  const valueStyles = {
    neutral: "text-slate-900",
    success: "text-emerald-700",
    warning: "text-amber-700",
  };

  return (
    <div
      className={`bg-white p-4 rounded-2xl border ${borderStyles[variant]} shadow-sm flex items-center justify-between transition hover:shadow-md`}
    >
      <div>
        <span
          className={`text-xs font-semibold uppercase tracking-wider block ${labelStyles[variant]}`}
        >
          {label}
        </span>
        <p className={`text-2xl font-black mt-1 ${valueStyles[variant]}`}>
          {value}
        </p>
      </div>
      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
        {icon}
      </div>
    </div>
  );
};

export default MetricCard;
