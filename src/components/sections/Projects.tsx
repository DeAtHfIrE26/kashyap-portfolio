"use client";

import Link from "next/link";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import { projects } from "@/lib/data";

const colorClass: Record<string, string> = {
  success: "text-success",
  cyan: "text-cyan",
  accent: "text-accent",
  warning: "text-warning",
};

export default function Projects() {
  const featured = projects[0];
  const rest = projects.slice(1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "#projects", start: "top 75%" },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="mx-auto max-w-[1400px] px-6 py-[var(--section-pad)] md:px-14">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">{"// 04 · PROJECTS"}</p>
      <h2 className="mb-10 font-syne text-[var(--fs-h2)] font-bold">Selected Work</h2>

      {featured ? (
        <GlowCard className="project-card mb-6">
          <div className="mb-5 h-[2px] w-full bg-[linear-gradient(90deg,var(--c-accent),var(--c-accent-2),var(--c-success))]" />
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs">★ FEATURED</span>
            {(featured.badges ?? []).map((badge) => (
              <span key={badge} className="rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs">
                {badge}
              </span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-[1fr_240px]">
            <div>
              <h3 className="font-syne text-[var(--fs-h2)] font-bold">{featured.title}</h3>
              <p className="text-sm text-t-secondary">{featured.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-t-secondary">{featured.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {featured.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs text-accent">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href={featured.github} target="_blank" className="rounded-full border border-[var(--b-subtle)] px-3 py-2 text-sm">
                  GitHub
                </Link>
                <Link href="https://ieeexplore.ieee.org" target="_blank" className="rounded-full border border-[var(--b-subtle)] px-3 py-2 text-sm">
                  IEEE Paper
                </Link>
                <Link href="https://iprsearch.ipindia.gov.in" target="_blank" className="rounded-full border border-[var(--b-subtle)] px-3 py-2 text-sm">
                  Patent
                </Link>
              </div>
            </div>
            <div className="hidden items-center justify-center md:flex">
              <div className="relative h-40 w-40">
                <div className="absolute inset-0 animate-spin rounded-full border border-[var(--b-mid)]" />
                <div className="absolute inset-5 animate-[spin_8s_linear_infinite_reverse] rounded-full border border-[var(--b-subtle)]" />
                <div className="absolute inset-[38%] rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </GlowCard>
      ) : null}

      <div className="project-grid grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 [&:has(.pcard:hover)_>.pcard:not(:hover)]:opacity-50">
        {rest.map((project) => (
          <GlowCard key={project.num} className="project-card pcard">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-sm text-t-muted">{project.num}</span>
              <Link href={project.github} target="_blank" className="text-t-secondary">
                <Github size={16} />
              </Link>
            </div>
            <p className={`text-xs ${colorClass[project.tagColor]}`}>{project.tag}</p>
            <h3 className="mt-1 font-syne text-xl font-semibold">{project.title}</h3>
            <p className="line-clamp-2 text-sm text-t-secondary">{project.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs">
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-4 origin-left scale-y-100 text-sm text-accent">View Project →</p>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
