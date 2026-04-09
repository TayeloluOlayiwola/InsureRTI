"use client";

import { forwardRef } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  size?: "sm" | "md";
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red text-white border border-brand-red font-mono uppercase tracking-[0.05em] hover:bg-[#cc2d32] hover:border-[#cc2d32]",
  secondary:
    "bg-transparent text-brand-red border border-brand-red font-mono uppercase tracking-[0.05em] hover:bg-brand-red hover:text-white",
  ghost:
    "bg-transparent text-text-secondary border-transparent font-sans hover:text-white hover:underline decoration-brand-red underline-offset-4",
};

const sizeClasses = {
  sm: "px-5 py-2.5 text-[13px]",
  md: "px-7 py-[14px] text-[13px]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", href, size = "md", className = "", children, ...props }, ref) => {
    const classes = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer select-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
