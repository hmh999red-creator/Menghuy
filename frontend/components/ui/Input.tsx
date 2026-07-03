import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-sm font-medium" style={{ color: "var(--fg)" }}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={`w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm outline-none transition-colors duration-150 focus:ring-0 disabled:opacity-50 ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-black/10 dark:border-white/15 focus:border-black dark:focus:border-white"
          } ${className}`}
          style={{ color: "var(--fg)" }}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
