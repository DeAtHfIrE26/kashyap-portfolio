"use client";

import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import CommandPalette from "@/components/core/CommandPalette";
import { personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "about",       label: "About" },
  { id: "experience",  label: "Experience" },
  { id: "skills",      label: "Skills" },
  { id: "projects",    label: "Projects" },
  { id: "research",    label: "Research" },
  { id: "contact",     label: "Contact" },
] as const;

const ALL_SECTION_IDS = ["hero", "about", "experience", "skills", "projects", "research", "contact"] as const;

function goTo(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [openPalette, setOpenPalette] = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [scrolled,    setScrolled]    = useState(false);

  const activeSection = useActiveSection(ALL_SECTION_IDS);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });

  useEffect(() => scrollY.on("change", (v) => setScrolled(v > 50)), [scrollY]);

  /* Close mobile menu on escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-[220] h-[2px] w-full origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg, var(--c-accent), var(--c-accent-2))",
        }}
      />

      <header
        className={cn(
          "fixed left-0 top-0 z-[100] w-full transition-all duration-500 will-change-transform",
          scrolled
            ? "border-b border-[var(--b-subtle)] bg-[rgba(2,2,10,0.82)] backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-6 md:px-14">

          {/* ── LOGO ── */}
          <button
            onClick={() => goTo("hero")}
            className="group flex items-center gap-3"
            data-cursor="link"
          >
            {/* Logo mark */}
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl">
              <div
                className="absolute inset-0"
                style={{ background: "var(--grad-accent)", opacity: 0.9 }}
              />
              <span className="relative font-syne text-sm font-extrabold text-white tracking-tight">
                KP
              </span>
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="font-syne text-sm font-bold text-[var(--t-primary)] leading-none">
                {personalInfo.name}
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[var(--t-muted)] mt-0.5">
                SOFTWARE ENGINEER
              </span>
            </div>
          </button>

          {/* ── CENTER NAV ── */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className={cn(
                  "relative px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-all duration-200",
                  activeSection === item.id
                    ? "text-[var(--t-primary)]"
                    : "text-[var(--t-muted)] hover:text-[var(--t-secondary)]",
                )}
                data-cursor="link"
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--b-subtle)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                {activeSection === item.id && (
                  <span className="absolute bottom-0.5 left-1/2 h-[2px] w-3 -translate-x-1/2 rounded-full bg-[var(--c-accent)]" />
                )}
              </button>
            ))}
          </nav>

          {/* ── RIGHT ACTIONS ── */}
          <div className="hidden items-center gap-2 md:flex">
            {/* Command palette trigger */}
            <button
              onClick={() => setOpenPalette(true)}
              className="flex items-center gap-1.5 rounded-full border border-[var(--b-mid)] px-3 py-1.5 font-mono text-[10px] text-[var(--t-muted)] transition hover:border-[var(--b-strong)] hover:text-[var(--t-secondary)]"
              data-cursor="button"
            >
              <span>⌘</span>
              <span>K</span>
            </button>

            {/* Download CV */}
            <Link
              href={personalInfo.resume}
              target="_blank"
              className="flex items-center gap-1.5 rounded-full border border-[var(--c-accent)] px-4 py-1.5 font-mono text-[11px] text-[var(--c-accent)] transition hover:bg-[var(--b-subtle)]"
              data-cursor="button"
            >
              Resume ↓
            </Link>
          </div>

          {/* ── HAMBURGER ── */}
          <button
            className="text-[var(--t-primary)] md:hidden"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ── MOBILE FULL-SCREEN MENU ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col justify-center gap-2 px-8"
            style={{ background: "rgba(2,2,10,0.97)", backdropFilter: "blur(24px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {/* Close */}
            <button
              className="absolute right-6 top-6 text-[var(--t-muted)]"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>

            {/* Mobile name */}
            <p className="mb-6 font-syne text-3xl font-extrabold gradient-text">
              Kashyap Patel
            </p>

            {[{ id: "hero", label: "Home" }, ...NAV_ITEMS].map((item, idx) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
                className="py-3 text-left font-syne text-4xl font-bold text-[var(--t-secondary)] transition hover:text-[var(--t-primary)]"
                onClick={() => { goTo(item.id); setMobileOpen(false); }}
              >
                {item.label}
              </motion.button>
            ))}

            {/* Mobile social links */}
            <div className="mt-8 flex gap-3">
              <Link href={personalInfo.github}   target="_blank" className="font-mono text-xs text-[var(--t-muted)] hover:text-[var(--t-secondary)]">GitHub</Link>
              <span className="text-[var(--t-muted)]">·</span>
              <Link href={personalInfo.linkedin}  target="_blank" className="font-mono text-xs text-[var(--t-muted)] hover:text-[var(--t-secondary)]">LinkedIn</Link>
              <span className="text-[var(--t-muted)]">·</span>
              <Link href={`mailto:${personalInfo.email}`} className="font-mono text-xs text-[var(--t-muted)] hover:text-[var(--t-secondary)]">Email</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette isOpen={openPalette} onClose={() => setOpenPalette(false)} />
    </>
  );
}
