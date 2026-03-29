"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type PreloaderProps = {
  onComplete: () => void;
};

export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef    = useRef<HTMLDivElement>(null);
  const barRef     = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    document.body.style.overflow = "hidden";

    const letters = rootRef.current.querySelectorAll<HTMLElement>(".pre-letter");
    const counter = counterRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
          if (rootRef.current) rootRef.current.style.display = "none";
          document.body.style.overflow = "";
        },
      });

      /* Count up 0→100 */
      const obj = { val: 0 };
      tl.to(
        obj,
        {
          val: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter) counter.textContent = String(Math.round(obj.val)).padStart(3, "0");
          },
        },
        0,
      );

      /* Loading bar */
      tl.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
        0,
      );

      /* KP monogram */
      tl.fromTo(
        "#pre-kp",
        { opacity: 0, scale: 0.7, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "back.out(1.8)" },
        0.25,
      );

      /* Horizontal rule */
      tl.fromTo(
        "#pre-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5, ease: "power3.out" },
        0.7,
      );

      /* Name letters stagger in */
      tl.fromTo(
        letters,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.035, ease: "power2.out" },
        0.9,
      );

      /* Subtitle */
      tl.fromTo(
        "#pre-sub",
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
        1.2,
      );

      /* Hold */
      tl.to({}, { duration: 0.5 }, 1.9);

      /* Split panels exit */
      tl.to(
        "#pre-top",
        { yPercent: -100, duration: 0.85, ease: "power4.inOut" },
        2.4,
      ).to(
        "#pre-bot",
        { yPercent: 100, duration: 0.85, ease: "power4.inOut" },
        "<",
      );
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      id="preloader"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: "var(--c-void)" }}
    >
      {/* Panels */}
      <div
        id="pre-top"
        className="absolute inset-x-0 top-0 h-1/2 will-change-transform"
        style={{ background: "var(--c-void)" }}
      />
      <div
        id="pre-bot"
        className="absolute inset-x-0 bottom-0 h-1/2 will-change-transform"
        style={{ background: "var(--c-void)" }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-4 select-none">

        {/* Monogram */}
        <div
          id="pre-kp"
          className="font-syne text-6xl font-extrabold gradient-text"
          style={{ opacity: 0, letterSpacing: "-0.05em" }}
        >
          KP
        </div>

        {/* Rule */}
        <div
          id="pre-rule"
          className="h-px w-32 origin-left"
          style={{
            background: "linear-gradient(90deg, var(--c-accent), var(--c-accent-2))",
            transform: "scaleX(0)",
          }}
        />

        {/* Name */}
        <div className="font-mono text-[11px] tracking-[0.4em] text-[var(--t-muted)]">
          {"KASHYAP PATEL".split("").map((ch, i) => (
            <span key={i} className="pre-letter inline-block" style={{ opacity: 0 }}>
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </div>

        {/* Subtitle */}
        <p
          id="pre-sub"
          className="font-mono text-[10px] tracking-[0.24em] text-[var(--t-muted)]"
          style={{ opacity: 0 }}
        >
          SOFTWARE ENGINEER · CLOUD · AI/ML
        </p>

        {/* Counter + bar */}
        <div className="mt-6 flex w-32 flex-col items-end gap-2">
          <span
            ref={counterRef}
            className="font-mono text-xs text-[var(--t-muted)]"
          >
            000
          </span>
          <div
            className="h-px w-full origin-left overflow-hidden rounded"
            style={{ background: "var(--b-subtle)" }}
          >
            <div
              ref={barRef}
              className="h-full w-full origin-left"
              style={{
                background: "linear-gradient(90deg, var(--c-accent), var(--c-accent-2))",
                transform: "scaleX(0)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
