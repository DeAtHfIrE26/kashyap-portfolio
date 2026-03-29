"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlowCard from "@/components/ui/GlowCard";
import { skillBento } from "@/lib/data";

const sizeClassMap: Record<string, string> = {
  large: "md:row-span-2",
  tall: "md:row-span-2",
  wide: "md:col-span-2",
  medium: "",
  small: "",
};

export default function Skills() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: "#skills", start: "top 75%" },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="mx-auto max-w-[1400px] px-6 py-[var(--section-pad)] md:px-14">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">{"// 03 · SKILLS"}</p>
      <h2 className="mb-10 font-syne text-[var(--fs-h2)] font-bold">Tech Stack Matrix</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[2fr_1fr_1fr]">
        {skillBento.map((card) => (
          <GlowCard
            key={card.id}
            className={`skill-card ${sizeClassMap[card.size] ?? ""}`}
            variant={card.color === "warning" ? "warning" : card.color === "success" ? "success" : "default"}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-3xl">{card.icon}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-t-muted">
                {card.label}
              </span>
            </div>
            <div className="space-y-2">
              {card.skills.map((skill) => (
                <div key={skill.name} className="group flex items-center justify-between gap-3 text-sm">
                  <span className="text-t-secondary transition group-hover:text-accent">{skill.name}</span>
                  <span className="font-mono text-xs">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={i < skill.level ? "text-accent drop-shadow-[0_0_4px_var(--c-accent)]" : "text-[var(--b-mid)]"}
                      >
                        ●
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
