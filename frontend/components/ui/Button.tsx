import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "contrast";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#475569] text-white hover:bg-[#334155] border border-[#475569] hover:border-[#334155]",
  secondary:
    "bg-transparent text-[var(--fg)] border border-[var(--border)] hover:border-[#475569] hover:text-[#475569]",
  ghost:
    "bg-transparent text-[var(--fg)] border border-transparent hover:text-[#475569]",
  contrast:
    "bg-[var(--fg)] text-[var(--bg)] border border-[var(--fg)] hover:opacity-80",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
