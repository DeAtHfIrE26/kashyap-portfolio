"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

type SplitRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
};

export default function SplitReveal({
  children,
  className,
  delay = 0,
  once = true,
}: SplitRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0 0 100% 0)", y: 20, opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            once,
          },
        },
      );
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [delay, once]);

  return (
    <div
      ref={ref}
      className={cn("will-change-transform [clip-path:inset(0_0_100%_0)]", className)}
    >
      {children}
    </div>
  );
}
