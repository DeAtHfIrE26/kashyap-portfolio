# Deployment Steps (Zero-Surprise)

## A. Accounts and keys

1. Create or log in to [Resend](https://resend.com/).
2. Verify your sender domain/email in Resend.
3. Create API key in Resend dashboard.
4. Create Cloudflare Turnstile site:
   - Get `Site Key`
   - Get `Secret Key`

## B. Environment values

Set these locally in `.env.local` and in Vercel project env:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL` (your inbox)
- `CONTACT_FROM_EMAIL` (verified sender in Resend)
- `TURNSTILE_SECRET_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_SITE_URL` (production URL)

## C. Asset checklist

Replace these files with your final assets before deploying:

- `public/kashyap-patel-resume.pdf`
- `public/favicon.svg`
- `public/apple-touch-icon.svg`

## D. Pre-deploy verification

Run in project root:

```bash
npm run build
npm run lint
npm run start
```

Then verify:

1. `http://localhost:3000` loads.
2. Resume opens at `http://localhost:3000/kashyap-patel-resume.pdf`.
3. `/resume` path also works after deploy (Vercel rewrite).
4. Contact form can submit when Turnstile is solved.

## E. Vercel deploy

1. Push repository to GitHub.
2. Import into Vercel.
3. Add all env vars (Production + Preview).
4. Deploy.
5. Re-test:
   - Contact form delivery to your mailbox
   - Resume view/download
   - favicon on tab and mobile shortcut icon
   - no console/network errors
