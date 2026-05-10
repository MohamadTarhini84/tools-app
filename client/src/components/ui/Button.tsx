import { type ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  loading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-blue-500 text-white hover:bg-blue-600 border border-transparent",
  outline:
    "bg-transparent text-white border border-white/25 hover:bg-white/10",
  ghost: "bg-transparent text-white hover:bg-white/10 border border-transparent",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-1.5 text-sm rounded-full",
  md: "px-5 py-2.5 text-sm rounded-full",
  lg: "px-7 py-3 text-base rounded-full",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  loading,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${disabled || loading ? "opacity-50 pointer-events-none" : ""} ${className}`;

  if (href) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
