"use client";

import { marqueeRow1, marqueeRow2 } from "@/lib/data";

type RowProps = {
  items: readonly string[];
  reverse?: boolean;
  duration: number;
};

function Row({ items, reverse, duration }: RowProps) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-3">
      <div
        className="animate-marquee flex w-max items-center gap-0 hover:[animation-play-state:paused]"
        style={{
          "--marquee-duration": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        } as React.CSSProperties}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="whitespace-nowrap font-mono text-[12px] tracking-[0.04em] text-[var(--t-muted)]"
          >
            {item}
            <span
              className="mx-4 text-[var(--c-accent)]"
              style={{ opacity: 0.6 }}
            >
              ·
            </span>
          </span>
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-[linear-gradient(to_right,var(--c-void),transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-[linear-gradient(to_left,var(--c-void),transparent)]" />
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="border-y border-[var(--b-subtle)] bg-[var(--c-base)]">
      <Row items={marqueeRow1} duration={38} />
      <div className="h-px bg-[var(--b-subtle)]" />
      <Row items={marqueeRow2} duration={46} reverse />
    </div>
  );
}
