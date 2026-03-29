"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";
import { personalInfo, stats, heroTerminalLines } from "@/lib/data";

const HeroScene = dynamic(() => import("@/components/webgl/HeroScene"), { ssr: false });
const StripeGradient = dynamic(() => import("@/components/webgl/StripeGradient"), { ssr: false });

const ROLES = [
  "Full Stack Engineer",
  "Cloud Architect",
  "AI/ML Systems Builder",
  "IEEE Published Researcher",
  "Patent Holder · inPASS",
] as const;

const SOCIAL_LINKS = [
  { href: "https://github.com/DeAtHfIrE26",                     icon: Github,   label: "GitHub" },
  { href: "https://www.linkedin.com/in/kashyap-patel2673",      icon: Linkedin, label: "LinkedIn" },
  { href: "https://leetcode.com/u/Kashyap_patel26/",            icon: Code2,    label: "LeetCode" },
  { href: `mailto:${personalInfo.email}`,                        icon: Mail,     label: "Email" },
] as const;

const STAT_COLOR_MAP = {
  accent:  "stat-accent",
  cyan:    "stat-cyan",
  success: "stat-success",
  warning: "stat-warning",
} as const;

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const nameRef      = useRef<HTMLDivElement>(null);

  const [typedCommand, setTypedCommand]  = useState("");
  const [lineIndex,    setLineIndex]     = useState(0);
  const [typedLines,   setTypedLines]    = useState<string[]>([]);
  const [roleIndex,    setRoleIndex]     = useState(0);
  const [roleFade,     setRoleFade]      = useState(true);

  /* ── Terminal typewriter ── */
  useEffect(() => {
    const command = "kashyap@portfolio:~$ identify --who";
    let i = 0;
    const t = window.setInterval(() => {
      i += 1;
      setTypedCommand(command.slice(0, i));
      if (i >= command.length) {
        window.clearInterval(t);
        window.setTimeout(() => setLineIndex(1), 200);
      }
    }, 55);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (lineIndex === 0) return;
    const target = heroTerminalLines[lineIndex - 1];
    if (!target) return;
    let j = 0;
    const t = window.setInterval(() => {
      j += 1;
      setTypedLines((prev) => {
        const next = [...prev];
        next[lineIndex - 1] = target.slice(0, j);
        return next;
      });
      if (j >= target.length) {
        window.clearInterval(t);
        window.setTimeout(() => setLineIndex((p) => p + 1), 80);
      }
    }, 22);
    return () => window.clearInterval(t);
  }, [lineIndex]);

  /* ── Role cycle ── */
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleFade(false);
      window.setTimeout(() => {
        setRoleIndex((p) => (p + 1) % ROLES.length);
        setRoleFade(true);
      }, 300);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  /* ── GSAP entrance ── */
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(".h-badge",   { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.1)
        .fromTo(".h-name-line", { yPercent: 110 },    { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.25)
        .fromTo(".h-role-row",  { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.7)
        .fromTo(".h-terminal",  { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.85)
        .fromTo(".h-stats",     { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.05)
        .fromTo(".h-cta",       { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06 }, 1.3)
        .fromTo(".h-social",    { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 }, 1.5);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
    >
      {/* WebGL gradient background */}
      <StripeGradient />

      {/* ── MAIN CONTENT GRID ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pb-20 pt-[7rem] md:px-14 lg:grid lg:grid-cols-[1fr_480px] lg:gap-12 xl:gap-20">

        {/* ════ LEFT COLUMN ════ */}
        <div className="flex flex-col gap-7">

          {/* STATUS BADGE */}
          <div
            className="h-badge hero-badge w-fit"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--c-success)]" />
            <span>AVAILABLE FOR HIRE</span>
            <span className="mx-1 text-[var(--b-mid)]">·</span>
            <span>NOIDA, INDIA</span>
          </div>

          {/* HERO NAME — editorial massive type */}
          <div
            ref={nameRef}
            className="flex flex-col leading-[0.88] tracking-[-0.04em]"
          >
            {/* Line 1 */}
            <div className="overflow-hidden py-1">
              <div
                className="h-name-line font-syne font-extrabold gradient-text glitch-text"
                style={{ fontSize: "var(--fs-hero)" }}
                data-text="KASHYAP"
              >
                KASHYAP
              </div>
            </div>
            {/* Line 2 */}
            <div className="overflow-hidden py-1">
              <div
                className="h-name-line font-syne font-extrabold"
                style={{
                  fontSize: "var(--fs-hero)",
                  color: "var(--t-primary)",
                  WebkitTextStroke: "1px rgba(110,95,255,0.5)",
                }}
              >
                PATEL
              </div>
            </div>
          </div>

          {/* CYCLING ROLE */}
          <div className="h-role-row flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-sm transition-all duration-300"
              style={{
                color: roleFade ? "var(--c-accent)" : "transparent",
                opacity: roleFade ? 1 : 0,
              }}
            >
              ◈ {ROLES[roleIndex]}
            </span>
            <span className="text-[var(--t-muted)] font-mono text-xs">|</span>
            <span className="font-mono text-xs text-[var(--t-muted)]">
              Software Engineer · Building systems that scale
            </span>
          </div>

          {/* TERMINAL */}
          <div className="h-terminal scanline relative overflow-hidden rounded-2xl border border-[var(--b-mid)] bg-[var(--c-base)]">
            {/* inner radial glow */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{ background: "radial-gradient(ellipse at 30% 0%, rgba(110,95,255,0.08) 0%, transparent 60%)" }}
            />
            {/* mac dots header */}
            <div className="relative flex items-center gap-2 border-b border-[var(--b-subtle)] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[var(--c-pink)] opacity-90" />
              <span className="h-3 w-3 rounded-full bg-[var(--c-warning)] opacity-90" />
              <span className="h-3 w-3 rounded-full bg-[var(--c-success)] opacity-90" />
              <span className="ml-3 font-mono text-[11px] text-[var(--t-muted)]">
                terminal — kashyap@portfolio
              </span>
            </div>
            {/* content */}
            <div className="relative p-4 font-mono text-[12.5px] leading-[1.9]">
              <p>
                <span className="text-[var(--c-success)]">kashyap</span>
                <span className="text-[var(--t-muted)]">@</span>
                <span className="text-[var(--c-accent-2)]">portfolio</span>
                <span className="text-[var(--t-muted)]">:~$ </span>
                <span className="text-[var(--t-primary)]">{typedCommand}</span>
                {typedCommand.length > 0 && lineIndex === 0 && (
                  <span className="ml-px inline-block h-[13px] w-[7px] animate-pulse bg-[var(--c-accent)]" />
                )}
              </p>
              <div className="mt-1 space-y-[2px]">
                {heroTerminalLines.map((_, idx) => (
                  <p key={idx} className="min-h-[1.9em] text-[var(--t-secondary)]">
                    {typedLines[idx] ?? ""}
                    {idx === heroTerminalLines.length - 1 &&
                      (typedLines[idx]?.length ?? 0) >= heroTerminalLines[idx].length && (
                      <span className="ml-1 inline-block h-[13px] w-[7px] animate-pulse bg-[var(--c-accent-2)]" />
                    )}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* STAT STRIP */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="h-stats noise-card relative overflow-hidden rounded-2xl border border-[var(--b-subtle)] bg-[var(--c-elevated)] p-4 transition-all duration-300 hover:border-[var(--b-mid)] hover:-translate-y-1"
              >
                <div className={`ticker-num ${STAT_COLOR_MAP[item.accent]}`}>
                  {item.value}
                  {item.suffix ?? ""}
                </div>
                <p className="mt-1 text-[11px] font-medium text-[var(--t-primary)] leading-tight">{item.label}</p>
                <p className="text-[10px] text-[var(--t-muted)] leading-tight">{item.sublabel}</p>
              </div>
            ))}
          </div>

          {/* CTA ROW */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="h-cta">
              <MagneticButton
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Work →
              </MagneticButton>
            </div>
            <div className="h-cta">
              <Link href={personalInfo.resume} target="_blank">
                <MagneticButton variant="ghost">Download CV ↓</MagneticButton>
              </Link>
            </div>
            <div className="h-cta">
              <MagneticButton
                variant="outline"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Let&apos;s Talk
              </MagneticButton>
            </div>
          </div>

          {/* SOCIAL ROW */}
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="h-social group flex h-9 w-9 items-center justify-center rounded-full border border-[var(--b-subtle)] text-[var(--t-muted)] transition-all duration-300 hover:border-[var(--b-mid)] hover:text-[var(--t-primary)] hover:-translate-y-0.5"
                data-cursor="link"
                aria-label={label}
              >
                <Icon size={15} />
              </Link>
            ))}
            <span className="ml-2 font-mono text-[10px] text-[var(--t-muted)] tracking-widest">
              / CONNECT
            </span>
          </div>
        </div>

        {/* ════ RIGHT COLUMN — WebGL Particle Canvas ════ */}
        <div className="relative hidden min-h-[600px] lg:flex lg:items-center lg:justify-center">
          {/* Decorative ring frame */}
          <div
            className="pointer-events-none absolute inset-4 rounded-full border border-[var(--b-subtle)] opacity-40"
            style={{ animation: "orb-drift-1 20s ease-in-out infinite alternate" }}
          />
          <div
            className="pointer-events-none absolute inset-10 rounded-full border border-[var(--b-subtle)] opacity-20"
            style={{ animation: "orb-drift-2 25s ease-in-out infinite alternate" }}
          />
          <HeroScene />
        </div>
      </div>

      {/* ── BOTTOM TICKER / SCROLL CUE ── */}
      <div className="relative z-10 border-t border-[var(--b-subtle)] px-6 py-4 md:px-14">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {(["Full Stack", "Cloud", "AI/ML", "IEEE Published", "Patent Holder"] as const).map((tag) => (
              <span key={tag} className="role-pill">{tag}</span>
            ))}
          </div>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="hidden items-center gap-2 font-mono text-[11px] text-[var(--t-muted)] transition hover:text-[var(--t-secondary)] md:flex"
            aria-label="Scroll to about section"
          >
            SCROLL
            <span className="inline-block animate-bounce">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
