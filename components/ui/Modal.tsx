"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = "md",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthStyles = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#352A1B]/55 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div
        className={cn(
          "relative z-10 w-full bg-[#FFF8EC] rounded-2xl shadow-elevated overflow-hidden border border-[#E4C99D] transition-all transform",
          maxWidthStyles[maxWidth]
        )}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#E4C99D] bg-[#F7D9A8]/45">
          <div>
            {title && <h3 className="text-lg font-bold text-[#453621] font-playfair">{title}</h3>}
            {description && <p className="text-xs text-[#7D6A4E] mt-0.5">{description}</p>}
          </div>
          <button
            onClick={onClose}
            className="text-[#95815A] hover:text-[#453621] rounded-lg p-1 transition hover:bg-[#FFE5B8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto text-[#5D4B32]">{children}</div>
      </div>
    </div>
  );
};
