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
          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftElement && (
          <div className="absolute left-3 pointer-events-none text-ink-muted">
            {leftElement}
          </div>
        )}
        <input
          id={inputId}
          className={`w-full py-2 text-xs font-medium rounded-xl border bg-surface transition focus:outline-none focus:ring-2 focus:ring-brand-500/20 ${
            leftElement ? "pl-9 pr-3.5" : "px-3.5"
          } ${
            errorMessage
              ? "border-rose-400 focus:border-rose-500 text-rose-600"
              : "border-subtle focus:border-brand-500 text-ink placeholder:text-ink-muted/60"
          } ${className}`}
          {...props}
        />
      </div>

      {errorMessage ? (
        <p className="text-[11px] text-rose-500 font-medium">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-[11px] text-ink-muted">{helperText}</p>
      ) : null}
    </div>
  );
};

export default Input;
