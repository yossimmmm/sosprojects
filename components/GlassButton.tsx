import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
  size?: "md" | "lg";
  variant?: "primary" | "secondary";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const GlassButton = forwardRef<HTMLButtonElement, Props>(function GlassButton(
  { children, className, asChild, size = "md", variant = "primary", ...rest },
  ref
) {
  const base = twMerge(
    "btn-glass",
    size === "lg" ? "btn-lg" : "",
    variant === "secondary" ? "bg-white/8 text-white/95 border-white/20" : "",
    className
  );

  return (
    <button ref={ref} className={base} {...rest}>
      {children}
    </button>
  );
});

export default GlassButton;