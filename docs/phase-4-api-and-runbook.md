# Phase 4 — Inquiry API, Security & Lead Workflow Runbook

## 1. Endpoint Contract (`POST /api/contact`)

- **Runtime:** Next.js App Router Route Handler (`src/app/api/contact/route.ts`)
- **Provider:** Resend (`resend` SDK) — retained existing working email engine
- **Payload size cap:** `16 KiB` (`413 Payload Too Large` if exceeded)
- **Header injection defense:** Strips `\r`/`\n` from `name`, `email`, `company`, `subject`
- **Honeypot:** Hidden `website` field silently returns `200` without sending email

### Request Body
```json
{
  "requestId": "req_m4k2a1_9x2b1c",
  "name": "Jane Founder",
  "email": "jane@example.com",
  "company": "Acme Construction Ltd",
  "subject": "SaaS Platform & MVP Development",
  "budget": "5000-10000",
  "timeline": "30-days",
  "projectSlug": "construction-intelligence-platform",
  "source": "service_saas-development",
  "message": "We need a multi-tenant portal...",
  "consentMarketing": false
}
```

### Status Codes
- `200 OK` — Inquiry delivered via Resend (or idempotently deduplicated on matching `requestId`). Returns `{ ok: true, success: true, referenceId, id, confirmationSent }`.
- `400 Bad Request` — Malformed JSON body.
- `409 Conflict` — Same `requestId` reused with a different payload fingerprint.
- `413 Payload Too Large` — Body exceeds 16 KiB.
- `422 Unprocessable Entity` — Validation error with `{ ok: false, code: "INVALID", error, fieldErrors }`.
- `429 Too Many Requests` — Rate limit exceeded (5 requests / 10 min per client key) with `Retry-After` header.
- `502 / 503` — Upstream Resend or config outage (client preserves form inputs for retry).

## 2. Environment Variable Names (Values Never Committed)

- `RESEND_API_KEY` (server-only, required)
- `CONTACT_FROM_EMAIL` (server-only, optional; defaults to `Sunkanmi Olowonishaye <info@sunkanmiolowonishaye.dev>`)
- `CONTACT_TO_EMAIL` (server-only, optional; defaults to `info@sunkanmiolowonishaye.dev`)
- `NEXT_PUBLIC_BOOKING_URL` (public, optional feature flag; when set to a verified Calendly or Google Calendar Appointment Schedule URL, activates the **Book a Discovery Call** card on `/contact`)

## 3. Security Headers (`next.config.ts`)

Applied across `/(.*)`:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## 4. Owner Lead Follow-Up Pipeline

1. **New** — Branded email arrives at `info@sunkanmiolowonishaye.dev` with unique `SO-YYMMDD-XXXXX` reference, scope, budget band, timeline, and source.
2. **Contacted** — Reply directly via `Reply-To` within 24 hours.
3. **Qualified** — Confirm scope, budget alignment, and channel (Direct, Upwork, or SK PROJECTS).
4. **Discovery Scheduled / Completed** — Conduct 30-min call (Africa/Lagos timezone).
5. **Proposal Sent → Won / Lost / Deferred**.
