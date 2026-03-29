import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  token?: string;
  website?: string;
};

const resendApiKey = process.env.RESEND_API_KEY;
const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
const toEmail = process.env.CONTACT_TO_EMAIL;
const fromEmail = process.env.CONTACT_FROM_EMAIL;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

function isPlaceholder(value: string | undefined): boolean {
  if (!value) {
    return true;
  }
  const normalized = value.trim().toLowerCase();
  return (
    normalized.includes("your_") ||
    normalized.includes("your-") ||
    normalized.includes("example.com") ||
    normalized.includes("yourdomain.com")
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request): Promise<NextResponse> {
  if (!resend || !toEmail || !fromEmail) {
    return NextResponse.json(
      { ok: false, error: "Server configuration missing." },
      { status: 500 },
    );
  }

  const shouldRequireTurnstile = process.env.NODE_ENV === "production";
  const hasConfiguredTurnstileSecret = !isPlaceholder(turnstileSecret);
  if (shouldRequireTurnstile && !hasConfiguredTurnstileSecret) {
    return NextResponse.json(
      { ok: false, error: "Security configuration missing." },
      { status: 500 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const message = payload.message?.trim();
  const token = payload.token?.trim();
  const website = payload.website?.trim();

  // Honeypot: bots often fill hidden "website" fields.
  if (website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!name || name.length < 2 || !email || !message) {
    return NextResponse.json({ ok: false, error: "All fields are required." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 400 });
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Message must be at least 10 characters." },
      { status: 400 },
    );
  }

  if (hasConfiguredTurnstileSecret && turnstileSecret) {
    if (!token) {
      return NextResponse.json(
        { ok: false, error: "Please complete verification." },
        { status: 400 },
      );
    }

    const turnstileResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: token,
        }),
      },
    );

    const turnstileResult = (await turnstileResponse.json()) as { success?: boolean };
    if (!turnstileResult.success) {
      return NextResponse.json(
        { ok: false, error: "Verification failed. Please retry." },
        { status: 400 },
      );
    }
  }

  try {
    const effectiveFrom =
      process.env.NODE_ENV === "production" ? fromEmail : "Portfolio Contact <onboarding@resend.dev>";

    await resend.emails.send({
      from: effectiveFrom,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
        "",
        `Sent at: ${new Date().toISOString()}`,
      ].join("\n"),
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to send message. Please try again.";

    if (message.toLowerCase().includes("verify")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Sender identity not verified in Resend. Verify your domain/sender email in Resend settings.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { ok: false, error: "Unable to send message. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
