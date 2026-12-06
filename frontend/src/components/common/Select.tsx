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
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        className={`w-full px-3.5 py-2 text-xs font-semibold rounded-xl border bg-white transition focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
          errorMessage
            ? "border-rose-300 focus:border-rose-500 text-rose-900"
            : "border-slate-300 focus:border-amber-500 text-slate-800"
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
        <p className="text-[11px] text-rose-600 font-medium">{errorMessage}</p>
      )}
    </div>
  );
};

export default Select;
