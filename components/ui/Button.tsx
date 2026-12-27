import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-poppins font-medium transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#FFE5B8] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

    const sizeStyles = {
      sm: "px-3 py-1.5 text-xs gap-1.5",
      md: "px-4 py-2.5 text-sm gap-2",
      lg: "px-6 py-3.5 text-base gap-2.5 font-semibold",
    };

    const variantStyles = {
      primary:
        "bg-[#95815A] text-[#FFF8EC] hover:bg-[#7A6947] focus:ring-[#95815A] shadow-warm",
      secondary:
        "bg-[#F7D9A8] text-[#5D4B32] hover:bg-[#EDD09C] focus:ring-[#95815A] border border-[#E4C99D]",
      outline:
        "border border-[#CBB28A] bg-[#FFF8EC] text-[#5D4B32] hover:bg-[#F7D9A8]/60 focus:ring-[#95815A] hover:border-[#95815A]",
      ghost:
        "text-[#5D4B32] hover:bg-[#F7D9A8]/70 hover:text-[#453621] focus:ring-[#95815A]",
      danger:
        "bg-[#9E5A3E] text-[#FFF8EC] hover:bg-[#82472E] focus:ring-[#9E5A3E] shadow-subtle",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
