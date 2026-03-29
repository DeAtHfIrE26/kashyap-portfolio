"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "@/components/ui/SplitReveal";
import GlowCard from "@/components/ui/GlowCard";
import CountUp from "@/components/ui/CountUp";
import { experiences, stats } from "@/lib/data";

const STAT_COLOR_MAP = {
  accent:  "var(--c-accent)",
  cyan:    "var(--c-accent-2)",
  success: "var(--c-success)",
  warning: "var(--c-warning)",
} as const;

export default function About() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: "#about", start: "top 78%" },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="mx-auto grid max-w-[1400px] gap-12 px-6 py-[var(--section-pad)] md:grid-cols-[55%_45%] md:px-14"
    >
      {/* ── LEFT ── */}
      <div className="space-y-6">
        <p className="about-reveal font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">
          {"// 01 · ABOUT ME"}
        </p>

        <SplitReveal className="about-reveal font-syne text-[var(--fs-h1)] font-bold leading-[1.05]">
          The Engineer Behind the System
        </SplitReveal>

        <p className="about-reveal text-[16px] leading-[1.9] text-[var(--t-secondary)]">
          I design and ship full-stack production systems that span cloud infrastructure, AI/ML
          pipelines, and real-time data workflows. At Gentell, I am the{" "}
          <span className="text-[var(--t-primary)] font-medium">sole developer</span> powering a
          Next.js + .NET + Azure platform serving 4,000+ active healthcare facilities — all at
          sub-100ms guaranteed SLA.
        </p>

        <p className="about-reveal text-[16px] leading-[1.9] text-[var(--t-secondary)]">
          I graduated from{" "}
          <span className="text-[var(--t-primary)] font-medium">VIT (CGPA 8.54)</span>, published{" "}
          <span className="text-[var(--t-primary)] font-medium">IEEE research at ICCCNT-2025</span>,
          and hold a{" "}
          <span className="text-[var(--t-primary)] font-medium">granted Indian Patent</span> on
          multimodal AI interview intelligence — inPASS App #202541122226.
        </p>

        <p className="about-reveal text-[16px] leading-[1.9] text-[var(--t-secondary)]">
          Now exploring senior-track opportunities across{" "}
          <span className="text-[var(--t-primary)] font-medium">
            Full Stack, Azure Cloud, and AI/ML product roles
          </span>{" "}
          — open to remote and international positions.
        </p>

        {/* Currently building card */}
        <div
          className="about-reveal relative overflow-hidden rounded-2xl border p-5"
          style={{
            borderColor: "rgba(255,178,63,0.28)",
            background: "rgba(255,178,63,0.03)",
          }}
        >
          <div className="absolute left-0 top-0 h-full w-[3px] bg-[var(--c-warning)]" />
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--c-warning)]">
            ● Currently Building
          </p>
          <p className="mt-2 text-[14px] leading-[1.8] text-[var(--t-secondary)]">
            {experiences[0]?.impact[0]}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(experiences[0]?.stack ?? []).map((s) => (
              <span
                key={s}
                className="rounded-full border border-[rgba(255,178,63,0.2)] px-2 py-0.5 font-mono text-[10px] text-[var(--c-warning)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT — Stat cards ── */}
      <div className="grid grid-cols-2 gap-4 content-start">
        {stats.map((item) => (
          <GlowCard key={item.label} className="about-reveal flex flex-col">
            <div className="mb-1" style={{ color: STAT_COLOR_MAP[item.accent] }}>
              <CountUp end={item.value} decimals={item.decimals} suffix={item.suffix} />
            </div>
            <p className="mt-auto text-[13px] font-semibold text-[var(--t-primary)] leading-snug">
              {item.label}
            </p>
            <p className="text-[11px] text-[var(--t-muted)] leading-snug">{item.sublabel}</p>
            <div
              className="mt-4 h-[2px] w-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${STAT_COLOR_MAP[item.accent]}, transparent)` }}
            />
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
