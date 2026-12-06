import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  errorMessage?: string | null;
  helperText?: string;
  leftElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  errorMessage,
  helperText,
  leftElement,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="w-full space-y-1">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftElement && (
          <div className="absolute left-3 pointer-events-none text-slate-400">
            {leftElement}
          </div>
        )}
        <input
          id={inputId}
          className={`w-full py-2 text-xs font-medium rounded-xl border bg-white transition focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
            leftElement ? "pl-9 pr-3.5" : "px-3.5"
          } ${
            errorMessage
              ? "border-rose-300 focus:border-rose-500 text-rose-900"
              : "border-slate-300 focus:border-amber-500 text-slate-800"
          } ${className}`}
          {...props}
        />
      </div>

      {errorMessage ? (
        <p className="text-[11px] text-rose-600 font-medium">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-[11px] text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
};

export default Input;
