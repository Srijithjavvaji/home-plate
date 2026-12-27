import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "outline";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}) => {
  const baseStyles = "inline-flex items-center font-poppins font-medium rounded-full";

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  const variantStyles = {
    default: "bg-[#F7D9A8] text-[#5D4B32] border border-[#E4C99D]",
    success: "bg-[#EEF2E8] text-[#4C603F] border border-[#C6D2B8]",
    warning: "bg-[#FFE5B8] text-[#7A5B2A] border border-[#DFC086]",
    danger: "bg-[#F9E7E0] text-[#8E4A31] border border-[#DFBFB2]",
    info: "bg-[#F4ECDC] text-[#5D4B32] border border-[#D9C4A2]",
    outline: "border border-[#CBB28A] text-[#5D4B32] bg-[#FFF8EC]",
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
};
