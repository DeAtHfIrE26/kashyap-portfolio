"use client";

import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  variant?: "default" | "warning" | "success";
};

const variantStyles: Record<NonNullable<GlowCardProps["variant"]>, string> = {
  default: "border-[var(--b-subtle)] hover:border-[var(--b-mid)] hover:shadow-[0_0_40px_rgba(110,95,255,0.12)]",
  warning: "border-[rgba(255,178,63,0.22)] hover:shadow-[0_0_40px_rgba(255,178,63,0.18)]",
  success: "border-[rgba(0,224,118,0.22)] hover:shadow-[0_0_40px_rgba(0,224,118,0.18)]",
};

export default function GlowCard({
  children,
  className,
  glowColor,
  variant = "default",
}: GlowCardProps) {
  const extraShadow = glowColor
    ? { boxShadow: `0 0 40px color-mix(in srgb, ${glowColor} 30%, transparent)` }
    : undefined;

  return (
    <div
      className={cn(
        "noise-card group relative overflow-hidden rounded-2xl border bg-[var(--c-elevated)] p-6",
        "transition-all duration-300 ease-[var(--ease-expo)]",
        "hover:-translate-y-1",
        variantStyles[variant],
        className,
      )}
      style={extraShadow}
    >
      {/* Top accent line */}
      <div className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--grad-accent)] transition-all duration-400 group-hover:w-full" />
      {children}
    </div>
  );
}
