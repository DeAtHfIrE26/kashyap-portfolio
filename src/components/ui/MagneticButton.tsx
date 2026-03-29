"use client";

import { motion } from "framer-motion";
import { type ButtonHTMLAttributes, type RefObject } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn, isMobile } from "@/lib/utils";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
};

const variantClasses: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--grad-accent)] text-white shadow-[0_8px_30px_rgba(110,95,255,0.35)] hover:brightness-110",
  ghost:
    "bg-transparent border border-[var(--b-mid)] text-t-primary hover:border-[var(--b-strong)]",
  outline:
    "bg-transparent border border-accent text-accent hover:bg-[var(--b-subtle)]",
};

export default function MagneticButton({
  children,
  className,
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const { ref, style, handlers } = useMagnetic();
  const mobile = typeof window !== "undefined" ? isMobile() : false;

  return (
    <motion.div
      ref={ref as RefObject<HTMLDivElement>}
      style={mobile ? undefined : style}
      onMouseMove={mobile ? undefined : handlers.onMouseMove}
      onMouseLeave={mobile ? undefined : handlers.onMouseLeave}
    >
      <button
        data-cursor="button"
        className={cn(
          "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
          variantClasses[variant],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    </motion.div>
  );
}
