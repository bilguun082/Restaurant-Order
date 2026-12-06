import React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  errorMessage?: string | null;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  errorMessage,
  className = "",
  id,
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="w-full space-y-1">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        className={`w-full px-3.5 py-2 text-xs font-semibold rounded-xl border bg-surface transition focus:outline-none focus:ring-2 focus:ring-brand-500/20 ${
          errorMessage
            ? "border-rose-400 focus:border-rose-500 text-rose-600"
            : "border-subtle focus:border-brand-500 text-ink"
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {errorMessage && (
        <p className="text-[11px] text-rose-500 font-medium">{errorMessage}</p>
      )}
    </div>
  );
};

export default Select;
