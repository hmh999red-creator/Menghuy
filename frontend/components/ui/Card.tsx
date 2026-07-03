import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border p-6 transition-all duration-150 hover:border-[#475569]/40 ${className}`}
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
      {...props}
    >
      {children}
    </div>
  );
}
