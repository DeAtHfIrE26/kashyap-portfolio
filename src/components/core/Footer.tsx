import Link from "next/link";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--b-subtle)]">
      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--c-accent), transparent)" }}
      />

      <div className="mx-auto max-w-[1400px] px-6 py-10 md:px-14">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl font-syne text-sm font-extrabold text-white"
              style={{ background: "var(--grad-accent)" }}
            >
              KP
            </div>
            <div>
              <p className="font-syne text-sm font-bold text-[var(--t-primary)]">{personalInfo.name}</p>
              <p className="font-mono text-[9px] tracking-widest text-[var(--t-muted)]">SOFTWARE ENGINEER</p>
            </div>
          </div>

          {/* Center stack */}
          <p className="font-mono text-[10px] tracking-wider text-[var(--t-muted)]">
            Next.js · GSAP · Three.js · Lenis · © 2025 Kashyap Patel
          </p>

          {/* Links */}
          <div className="flex items-center gap-4">
            {[
              { label: "GitHub",   href: personalInfo.github },
              { label: "LinkedIn", href: personalInfo.linkedin },
              { label: "Email",    href: `mailto:${personalInfo.email}` },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-mono text-[10px] text-[var(--t-muted)] transition hover:text-[var(--t-secondary)]"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-[10px] text-[var(--t-muted)]">
          Built with obsession, caffeine, and too many terminal tabs.
        </p>
      </div>
    </footer>
  );
}
