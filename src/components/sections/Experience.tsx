"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences } from "@/lib/data";
import { isMobile } from "@/lib/utils";

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setMobile(isMobile());
  }, []);

  useEffect(() => {
    if (mobile || !trackRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const cards = trackRef.current;
    const ctx = gsap.context(() => {
      const distance = cards.scrollWidth - window.innerWidth;
      gsap.to(cards, {
        x: -Math.max(distance, 0),
        ease: "none",
        scrollTrigger: {
          trigger: "#experience",
          start: "top top",
          end: `+=${Math.max(distance + window.innerHeight, window.innerHeight)}`,
          pin: true,
          scrub: 0.8,
          snap: experiences.length > 1 ? 1 / (experiences.length - 1) : 1,
        },
      });
    });

    return () => ctx.revert();
  }, [mobile]);

  useEffect(() => {
    if (!mobile) {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [mobile]);

  return (
    <section id="experience" className="overflow-hidden py-[var(--section-pad)]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--c-accent)]">{"// 02 · EXPERIENCE"}</p>
        <h2 className="mb-10 font-syne text-[var(--fs-h2)] font-bold">Where I&apos;ve Shipped</h2>
      </div>
      <div
        ref={trackRef}
        className={`flex gap-6 ${mobile ? "mx-auto max-w-[1400px] flex-col px-6 md:px-14" : "w-max pb-10 pl-14 pr-[25vw]"}`}
      >
        {experiences.map((exp) => (
          <article
            key={exp.num}
            className={`exp-card relative rounded-2xl border border-[var(--b-mid)] bg-elevated p-6 ${
              mobile ? "w-full" : "w-[74vw] max-w-[720px]"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-3xl text-accent">{exp.num}</span>
              {exp.isCurrent ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--b-subtle)] px-2 py-1 text-xs text-success">
                  <span className="size-2 animate-pulse rounded-full bg-success" />
                  CURRENT
                </span>
              ) : null}
            </div>
            <h3 className="font-syne text-2xl font-bold text-t-primary">{exp.company}</h3>
            <p className="text-sm text-accent">{exp.role}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-t-secondary">
              <span className="rounded-full border border-[var(--b-subtle)] px-2 py-1">{exp.period}</span>
              <span className="rounded-full border border-[var(--b-subtle)] px-2 py-1">{exp.location}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-t-secondary">
              {exp.impact.map((point) => (
                <li key={point}>↳ {point}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {exp.stack.map((stack) => (
                <span
                  key={stack}
                  className="rounded-full border border-[var(--b-subtle)] px-2 py-1 font-mono text-xs text-accent"
                >
                  {stack}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
