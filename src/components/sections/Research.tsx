"use client";

import SplitReveal from "@/components/ui/SplitReveal";
import GlowCard from "@/components/ui/GlowCard";
import { patent, publications } from "@/lib/data";

export default function Research() {
  return (
    <section id="research" className="mx-auto max-w-[1400px] px-6 py-[var(--section-pad)] md:px-14">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">{"// 05 · RESEARCH"}</p>
      <SplitReveal className="mb-10 font-syne text-[var(--fs-h2)] font-bold">
        Research &amp; Patent Work
      </SplitReveal>
      <div className="grid gap-6 md:grid-cols-[45%_55%]">
        <GlowCard variant="warning">
          <div className="mb-3 h-[2px] w-full bg-warning" />
          <p className="font-mono text-xs tracking-[0.22em] text-warning">
            🏛 INDIAN PATENT OFFICE
          </p>
          <h3 className="mt-2 font-syne text-[var(--fs-h3)] font-bold">{patent.title}</h3>
          <dl className="mt-4 grid grid-cols-[100px_1fr] gap-y-2 text-sm text-t-secondary">
            <dt>Office</dt>
            <dd>{patent.office}</dd>
            <dt>App No.</dt>
            <dd>{patent.appNumber}</dd>
            <dt>Year</dt>
            <dd>{patent.year}</dd>
            <dt>Technology</dt>
            <dd>{patent.tech}</dd>
          </dl>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--b-subtle)] px-3 py-1 text-xs text-success">
            <span className="size-2 rounded-full bg-success" /> ● Published & Verified
          </span>
        </GlowCard>

        <div className="space-y-3">
          {publications.map((publication) => (
            <GlowCard key={publication.title} className="transition hover:translate-x-1">
              <span
                className={`inline-block rounded-full px-2 py-1 font-mono text-[10px] ${
                  publication.type === "ieee"
                    ? "bg-[rgba(0,207,255,0.1)] text-cyan"
                    : "bg-[rgba(110,95,255,0.12)] text-accent"
                }`}
              >
                {publication.badge}
              </span>
              <h4 className="mt-2 font-syne text-lg">{publication.title}</h4>
              <p className="text-sm text-t-secondary">{publication.venue}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
