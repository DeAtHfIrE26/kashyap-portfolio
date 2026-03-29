"use client";

import GlowCard from "@/components/ui/GlowCard";
import { certifications } from "@/lib/data";

const providerColor: Record<string, string> = {
  google: "bg-cyan",
  aws: "bg-warning",
  udemy: "bg-accent",
  coursera: "bg-success",
  accent: "bg-accent",
};

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-[1400px] px-6 py-[var(--section-pad)] md:px-14">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">{"// 06 · CREDENTIALS"}</p>
      <h2 className="mb-10 font-syne text-[var(--fs-h2)] font-bold">Certifications</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {certifications.map((cert) => (
          <GlowCard key={cert.name}>
            <div className="mb-3 flex items-center gap-2">
              <span className={`size-2 rounded-full ${providerColor[cert.color] ?? "bg-accent"}`} />
              <p className="font-mono text-xs text-t-muted">{cert.provider}</p>
            </div>
            <h3 className="font-syne text-lg text-t-primary">{cert.name}</h3>
            <span className="mt-3 inline-block rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs text-success">
              Verified ✓
            </span>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
