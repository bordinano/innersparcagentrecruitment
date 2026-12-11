# InnerSPARC Recruitment Landing Page

A responsive Taglish recruitment and lead-capture landing page built with Next.js App Router, TypeScript, and Framer Motion.

## Features

- Responsive recruitment landing page with hero, founder message, agent pain points, roadmap, free Blueprint offer, awards, support details, FAQ, and calls to action.
- Animated sections and modal using Framer Motion.
- Lead form with required name, email, Philippine mobile number, and consent fields.
- Lead submission handled by `app/api/lead/route.ts`.

## Run locally

```bash
npm install
npm run dev
```

## Lead form setup

Create a local `.env.local` file and set `LEAD_WEBHOOK_URL` to the approved endpoint that should receive submitted leads. Keep this value private and do not commit `.env.local`. In production, the form returns an unavailable response if the webhook is not configured.

Update `TEAM_MESSAGE_URL` in `app/page.tsx` with the official WhatsApp destination. The privacy link points to `/privacy`; add the approved privacy notice page before collecting real leads.

## Before publishing

Confirm the award records, recruitment terms, commission claims, and project availability. Keep sample testimonials disabled until they are replaced with real, approved testimonials.
