# DryShine

Marketing website (Croatian) for DryShine, a Split-based deep-cleaning service
for cars, carpets, and furniture. Built with Next.js.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Other useful commands:

```bash
npm test        # run the test suite (Vitest)
npm run lint    # run ESLint
npm run build   # production build
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values:

```bash
cp .env.example .env.local
```

- `RESEND_API_KEY` — API key used to send contact-form emails via [Resend](https://resend.com).
- `CONTACT_TO_EMAIL` — the email address that receives contact-form submissions.

If `RESEND_API_KEY` is missing, the site still renders normally; only
submitting the contact form will show a graceful Croatian error message
instead of sending an email.

## Before going live

- [ ] Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to real values (not the placeholders in `.env.example`).
- [ ] The `from` address in `app/actions/sendContact.ts` (`upiti@dryshine-split.example`) is a placeholder `.example` domain. Replace it with a real, Resend-verified sending domain — the contact form cannot deliver email until this is done.
- [ ] The reviews in `lib/reviews.ts` are fictional placeholders. Replace them with real customer reviews when available.
- [ ] The images in `public/images/` are placeholder AI-generated visuals. Replace them with real photos once the client provides them.
