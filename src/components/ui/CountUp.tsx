"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

type CountUpProps = {
  end: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

export default function CountUp({
  end,
  decimals = 0,
  suffix = "",
  duration = 2.0,
  className,
}: CountUpProps) {
  const [value, setValue] = useState(0);
  const hasPlayed = useRef(false);
  const ref        = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current || hasPlayed.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed.current) return;

        hasPlayed.current = true;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration,
          ease: "power3.out",
          onUpdate: () => setValue(obj.val),
        });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [duration, end]);

  const display =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString();

  return (
    <span
      ref={ref}
      className={cn("ticker-num font-syne font-extrabold", className)}
    >
      {display}
      {suffix}
    </span>
  );
}
