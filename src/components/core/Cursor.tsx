"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useCursor } from "@/providers/CursorProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorStateStyle = {
  innerSize: number;
  innerBg: string;
  outerSize: number;
  outerBorder: string;
  outerBg: string;
  label: string;
  opacity: number;
};

const cursorStyles: Record<string, CursorStateStyle> = {
  default: {
    innerSize: 8,
    innerBg: "var(--c-accent)",
    outerSize: 44,
    outerBorder: "1.5px solid currentColor",
    outerBg: "transparent",
    label: "",
    opacity: 1,
  },
  link: {
    innerSize: 0,
    innerBg: "transparent",
    outerSize: 56,
    outerBorder: "1.5px solid currentColor",
    outerBg: "transparent",
    label: "→",
    opacity: 1,
  },
  button: {
    innerSize: 0,
    innerBg: "transparent",
    outerSize: 88,
    outerBorder: "0 solid transparent",
    outerBg: "var(--grad-accent)",
    label: "",
    opacity: 1,
  },
  project: {
    innerSize: 6,
    innerBg: "var(--t-primary)",
    outerSize: 72,
    outerBorder: "1.5px solid currentColor",
    outerBg: "transparent",
    label: "VIEW",
    opacity: 1,
  },
  drag: {
    innerSize: 6,
    innerBg: "var(--t-primary)",
    outerSize: 100,
    outerBorder: "1.5px solid currentColor",
    outerBg: "transparent",
    label: "DRAG",
    opacity: 1,
  },
};

export default function Cursor() {
  const prefersReducedMotion = useReducedMotion();
  const { cursorState, cursorColor } = useCursor();
  const [mounted, setMounted] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const stateStyle = useMemo(
    () => cursorStyles[cursorState] ?? cursorStyles.default,
    [cursorState],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    if (prefersReducedMotion || window.innerWidth < 768) {
      return;
    }

    const onMouseMove = (event: MouseEvent): void => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!mounted) {
    return null;
  }

  if (prefersReducedMotion || window.innerWidth < 768) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[300] mix-blend-screen"
      style={{ x: springX, y: springY, color: cursorColor }}
    >
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          width: stateStyle.outerSize,
          height: stateStyle.outerSize,
          border: stateStyle.outerBorder,
          background: stateStyle.outerBg,
          opacity: stateStyle.opacity,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
      >
        {stateStyle.label ? (
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-t-primary">
            {stateStyle.label}
          </span>
        ) : null}
      </motion.div>
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          width: stateStyle.innerSize,
          height: stateStyle.innerSize,
          backgroundColor: stateStyle.innerBg,
          opacity: stateStyle.innerSize > 0 ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
      />
    </motion.div>
  );
}
