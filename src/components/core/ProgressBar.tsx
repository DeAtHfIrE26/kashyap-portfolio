"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ProgressBar() {
  const progress = useScrollProgress();
  const smoothProgress = useSpring(0, { stiffness: 140, damping: 24 });

  useEffect(() => {
    smoothProgress.set(progress);
  }, [progress, smoothProgress]);

  return (
    <motion.div
      className="fixed left-0 top-0 z-[200] h-[2px] w-full origin-left bg-[var(--grad-accent)]"
      style={{ scaleX: smoothProgress }}
    />
  );
}
