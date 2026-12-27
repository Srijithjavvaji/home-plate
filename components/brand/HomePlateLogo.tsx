import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HomePlateLogoProps {
  size?: number;
  showWordmark?: boolean;
  variant?: "default" | "light";
  className?: string;
}

/**
 * Official HomePlate Circular Botanical Emblem Logo
 * Uses the user's uploaded circular emblem artwork (updated to exact "HomePlate" wordmark)
 * paired with the official "FRESH • FLAVORFUL • ORGANIC" tagline.
 */
export const HomePlateLogo: React.FC<HomePlateLogoProps> = ({
  size = 48,
  showWordmark = true,
  variant = "default",
  className,
}) => {
  const textColor = variant === "light" ? "text-[#FFF8EC]" : "text-[#5D4B32]";
  const taglineColor = variant === "light" ? "text-[#F7D9A8]" : "text-[#95815A]";
  const ringBorder =
    variant === "light"
      ? "border-[#F7D9A8]/60 bg-[#FFE5B8]"
      : "border-[#E4C99D] bg-[#FFE5B8]";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className={cn(
          "relative rounded-full overflow-hidden border shadow-subtle shrink-0",
          ringBorder
        )}
        style={{ width: size, height: size }}
      >
        <Image
          src="/images/homeplate-logo.png"
          alt="HomePlate — Fresh • Flavorful • Organic"
          fill
          sizes={`${size}px`}
          className="object-cover scale-[1.08]"
          priority
        />
      </div>

      {showWordmark && (
        <div className="leading-none">
          <span
            className={cn(
              "brand-wordmark block font-bold tracking-tight transition-colors",
              size >= 60 ? "text-2xl sm:text-3xl" : "text-xl",
              textColor
            )}
          >
            HomePlate
          </span>
          <span
            className={cn(
              "block text-[9px] sm:text-[10px] font-poppins font-medium uppercase tracking-[0.14em] mt-1",
              taglineColor
            )}
          >
            Fresh • Flavorful • Organic
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Centered circular emblem stamp for Hero, Welcome, and empty states
 */
export const HomePlateEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 156,
  className,
}) => (
  <div
    className={cn(
      "relative rounded-full overflow-hidden border border-[#E4C99D] bg-[#FFE5B8] shadow-card mx-auto shrink-0",
      className
    )}
    style={{ width: size, height: size }}
  >
    <Image
      src="/images/homeplate-logo.png"
      alt="HomePlate Official Logo — Fresh • Flavorful • Organic"
      fill
      sizes={`${size}px`}
      className="object-cover scale-[1.04]"
      priority
    />
  </div>
);
