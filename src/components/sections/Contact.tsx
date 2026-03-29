"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Turnstile from "react-turnstile";
import MagneticButton from "@/components/ui/MagneticButton";
import { personalInfo } from "@/lib/data";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [verificationUnavailable, setVerificationUnavailable] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const rawTurnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileSiteKey =
    rawTurnstileSiteKey &&
    !rawTurnstileSiteKey.toLowerCase().includes("your_turnstile_site_key")
      ? rawTurnstileSiteKey
      : undefined;
  const isTurnstileEnabled = Boolean(turnstileSiteKey);
  const requireVerification = isTurnstileEnabled && process.env.NODE_ENV === "production";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: "#contact", start: "top 80%" },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setErrorMessage("");
    setStatus("idle");

    if (requireVerification && !token && !verificationUnavailable) {
      setStatus("error");
      setErrorMessage("Please complete verification before sending.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, token, website }),
      });
      const result = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Failed to submit message.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setToken(null);
      setVerificationUnavailable(false);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to send message. Please retry.",
      );
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-6 py-[var(--section-pad)] md:px-14">
      <div className="contact-reveal grid gap-6 rounded-2xl border border-[var(--b-mid)] bg-elevated p-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs tracking-[0.24em] text-[var(--c-pink)]">CONTACT</p>
          <h2 className="mt-2 font-syne text-[var(--fs-h2)] font-bold">Let&apos;s build something sharp.</h2>
          <p className="mt-3 text-sm text-t-secondary">
            Open to roles in {personalInfo.targetRoles.join(" · ")}.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link className="rounded-xl border border-[var(--b-subtle)] p-3 text-sm" href={personalInfo.github} target="_blank">
              GitHub
            </Link>
            <Link className="rounded-xl border border-[var(--b-subtle)] p-3 text-sm" href={personalInfo.linkedin} target="_blank">
              LinkedIn
            </Link>
            <Link className="rounded-xl border border-[var(--b-subtle)] p-3 text-sm" href={personalInfo.leetcode} target="_blank">
              LeetCode
            </Link>
            <Link className="rounded-xl border border-[var(--b-subtle)] p-3 text-sm" href={`mailto:${personalInfo.email}`}>
              Email
            </Link>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className="hidden"
            aria-hidden="true"
            name="website"
          />
          <label className="group block">
            <span className="mb-1 block text-xs text-t-muted">Name</span>
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-xl border border-[var(--b-subtle)] bg-base px-3 py-2 text-sm outline-none transition focus:border-[var(--b-strong)]"
            />
          </label>
          <label className="group block">
            <span className="mb-1 block text-xs text-t-muted">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-[var(--b-subtle)] bg-base px-3 py-2 text-sm outline-none transition focus:border-[var(--b-strong)]"
            />
          </label>
          <label className="group block">
            <span className="mb-1 block text-xs text-t-muted">Message</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="w-full rounded-xl border border-[var(--b-subtle)] bg-base px-3 py-2 text-sm outline-none transition focus:border-[var(--b-strong)]"
            />
          </label>

          {turnstileSiteKey ? (
            <Turnstile
              sitekey={turnstileSiteKey}
              theme="dark"
              onVerify={(value) => setToken(value)}
              onExpire={() => setToken(null)}
              onError={() => {
                setToken(null);
                setVerificationUnavailable(true);
                setErrorMessage(
                  "Verification unavailable. You can still submit while configuring.",
                );
              }}
            />
          ) : process.env.NODE_ENV !== "production" ? (
            <p className="font-mono text-xs text-warning">
              Turnstile key not configured yet. Submission works in dev; enable it before production.
            </p>
          ) : null}

          <MagneticButton type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Launching..." : "Launch Message →"}
          </MagneticButton>

          {status === "success" ? (
            <p className="font-mono text-xs text-success">$ message_sent --status success</p>
          ) : null}
          {status === "error" ? (
            <p className="font-mono text-xs text-warning">
              $ message_failed --retry {errorMessage ? `(${errorMessage})` : ""}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
