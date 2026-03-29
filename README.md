## Kashyap Patel Portfolio

Production-ready Next.js 14 portfolio with GSAP, WebGL, and secure contact flow using Resend + Cloudflare Turnstile.

## 1) Local Setup

```bash
npm install
cp .env.example .env.local
```

Fill `.env.local` with real values:

```env
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Run:

```bash
npm run build
npm run lint
npm run dev
```

## 2) Required Asset Replacements (Before Deploy)

- Replace `public/favicon.svg` with your custom favicon artwork (same filename recommended).
- Replace `public/apple-touch-icon.svg` with your iOS icon artwork.
- Place your actual resume at: `public/kashyap-patel-resume.pdf`.

## 3) Contact Stack

The contact form posts to `POST /api/contact`:
- Turnstile token is verified server-side.
- Email is sent with Resend server-side.
- No mail API key is exposed to the browser.
- Visitors do NOT need email verification. Only your `CONTACT_FROM_EMAIL` must be verified in Resend.

## 4) Vercel Deployment Checklist

1. Import repo in Vercel.
2. Add all `.env.example` variables to Production (and Preview).
3. Set `NEXT_PUBLIC_SITE_URL` to your final domain, e.g. `https://yourdomain.com`.
4. Deploy.
5. Validate:
   - `/` loads with no console errors
   - `/kashyap-patel-resume.pdf` opens in browser
   - `/resume` opens same PDF
   - contact form submits successfully
   - favicon shows in browser tab
