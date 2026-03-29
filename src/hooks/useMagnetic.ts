"use client";

import { useMotionValue, useSpring } from "framer-motion";
import { type MouseEvent, type RefObject, useMemo, useRef } from "react";
import { isMobile } from "@/lib/utils";

type MagneticHandlers = {
  onMouseMove: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
};

type MagneticResult = {
  ref: RefObject<HTMLElement>;
  style: {
    x: ReturnType<typeof useSpring>;
    y: ReturnType<typeof useSpring>;
  };
  handlers: MagneticHandlers;
};

export function useMagnetic(): MagneticResult {
  const ref = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 150, damping: 15 });
  const y = useSpring(rawY, { stiffness: 150, damping: 15 });

  const handlers = useMemo<MagneticHandlers>(
    () => ({
      onMouseMove: (event) => {
        if (isMobile() || !ref.current) {
          return;
        }
        const rect = ref.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        rawX.set((event.clientX - cx) * 0.4);
        rawY.set((event.clientY - cy) * 0.4);
      },
      onMouseLeave: () => {
        rawX.set(0);
        rawY.set(0);
      },
    }),
    [rawX, rawY],
  );

  return { ref, style: { x, y }, handlers };
}
